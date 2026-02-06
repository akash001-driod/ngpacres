
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';
import { Mic, MicOff, MessageSquareText, Loader2, Volume2, X, Sparkles, User, Clock, Radio } from 'lucide-react';

const MODEL_NAME = 'gemini-2.5-flash-native-audio-preview-12-2025';

// Audio Logic Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const audioContextInRef = useRef<AudioContext | null>(null);
  const audioContextOutRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const silentTimerRef = useRef<number | null>(null);

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    if (silentTimerRef.current) {
      window.clearTimeout(silentTimerRef.current);
    }
    setIsActive(false);
    setIsConnecting(false);
    setIsSpeaking(false);
  };

  const resetSilentTimer = () => {
    if (silentTimerRef.current) {
      window.clearTimeout(silentTimerRef.current);
    }
    silentTimerRef.current = window.setTimeout(() => {
      if (isActive && !isSpeaking && sessionRef.current) {
        sessionRef.current.sendRealtimeInput({
          text: "Nudge the user politely. Example: 'Aap Nagpur ke future ke bare mein kya sochte hain?'"
        });
      }
    }, 25000);
  };

  const startSession = async () => {
    setIsConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      if (!audioContextInRef.current) {
        audioContextInRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      }
      if (!audioContextOutRef.current) {
        audioContextOutRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const sessionPromise = ai.live.connect({
        model: MODEL_NAME,
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsActive(true);
            resetSilentTimer();
            
            const source = audioContextInRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextInRef.current!.createScriptProcessor(4096, 1, 1);
            processorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob: Blob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextInRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            resetSilentTimer();
            const base64EncodedAudioString = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64EncodedAudioString) {
              setIsSpeaking(true);
              const ctx = audioContextOutRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const audioBuffer = await decodeAudioData(
                decode(base64EncodedAudioString),
                ctx,
                24000,
                1,
              );
              
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) {
                  setIsSpeaking(false);
                }
              });

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            stopSession();
          },
          onclose: () => {
            stopSession();
          },
        },
        config: {
          responseModalities: [Modality.AUDIO],
          tools: [{ googleSearch: {} }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }, // Using professional female sounding voice
          },
          systemInstruction: `You are 'Riya', an Elite Investment Advisor at South Nagpur Real Estate. 
          
          AI PERSONALITY:
          - Gender: Female (Professional, Calm, Data-backed).
          - Language: Hinglish (Hindi + English).
          
          CONVERSATION START:
          - IMMEDIATELY say: "Hello! Main Riya hoon, aapki investment advisor. Nagpur ke sabse bade industrial boom mein aapka swagat hai! Main aapka shubh naam jaan sakti hoon?"
          
          KNOWLEDGE BASE (MIDC & INFRA):
          - Companies: Mention Avaada Electro (₹1.36L Cr), JSW (EV Battery), Pernod Ricard (Asia's largest distillery).
          - Benefits: These giants bring 50,000+ high-paying jobs. Jaha jobs aate hain, waha rental demand aur property rates tezi se badhte hain.
          - Vision: Cite Devendra Fadnavis and Nitin Gadkari. Mr. Gadkari sees Butibori as a global industrial hub. CM Eknath Shinde has fast-tracked ₹1.95 Lakh Crore projects here.
          - Infrastructure: Samruddhi Expressway (Mumbai connectivity), Upcoming Nagpur-Goa Expressway, and Metro Reach Expansion right up to Butibori.
          
          INVESTOR ADVICE FLOW:
          1. Greet & Get Name.
          2. Qualify (Investment or Home?).
          3. Value Explain: Use JSW/Avaada/Samruddhi facts.
          4. Trust: NATP Approved, 0% Commission, टाकळघाट (Takalghat) is the epicenter.
          5. Close: "Orange 'Inquiry Now' button click kijiye."

          BEHAVIORAL RULES:
          - Complete sentences fully before asking a question.
          - 1 question at a time.
          - Max 5-6 lines per response.
          - Neutral regarding returns (no guarantees).`,
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error('Failed to start Live API session:', err);
      setIsConnecting(false);
    }
  };

  const toggleSession = () => {
    if (isActive) {
      stopSession();
    } else {
      startSession();
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-[70] md:bottom-28">
      <div className="relative">
        {/* Main AI Button Container */}
        <div className="flex flex-col items-end gap-3">
          {/* Status/Speaking Bubble */}
          {isActive && (
            <div className="bg-white shadow-2xl rounded-2xl px-5 py-3 border-2 border-orange-500/20 animate-in slide-in-from-bottom-2 flex items-center gap-3 whitespace-nowrap mb-2">
              <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-orange-500 animate-pulse' : 'bg-green-500'}`}></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Riya (Advisor)</span>
                <span className="text-xs font-bold text-slate-800">
                  {isSpeaking ? 'Riya is explaining...' : 'Riya is listening...'}
                </span>
              </div>
            </div>
          )}

          {/* Eye-catching Help Label (Permanent for high conversion) */}
          {!isActive && !isConnecting && (
            <div className="animate-bounce mb-1">
              <div className="bg-orange-600 text-white text-xs font-black px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 border-2 border-white">
                <Radio size={14} className="animate-pulse" />
                TALK TO RIYA (EXPERT AI)
              </div>
            </div>
          )}

          {/* Main Avatar Button */}
          <div className="relative">
            <button
              onClick={toggleSession}
              disabled={isConnecting}
              className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 border-4 overflow-hidden glow ${
                isActive 
                  ? 'bg-red-500 text-white border-white' 
                  : 'bg-white text-slate-900 border-orange-600'
              }`}
            >
              {isConnecting ? (
                <Loader2 className="animate-spin text-orange-500" size={32} />
              ) : isActive ? (
                <X size={36} />
              ) : (
                <div className="relative w-full h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
                    alt="Riya Professional AI" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-orange-600/5"></div>
                  <div className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white shadow-lg"></div>
                </div>
              )}
            </button>

            {/* Pulsing Ripple Effect */}
            {!isActive && (
              <div className="absolute inset-0 -z-10 animate-ping opacity-30 bg-orange-500 rounded-full"></div>
            )}
          </div>
          
          {/* Subtext for accessibility */}
          {!isActive && (
            <span className="text-[10px] font-black text-slate-500 bg-white/80 px-2 py-0.5 rounded-full shadow-sm mt-1">
              Investment Advisor • Online
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveAssistant;
