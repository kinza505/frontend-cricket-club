import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import vedio2 from "../assets/cricket-1.mp4";
import vedio3 from "../assets/cricket-22.mp4";
import vedio5 from "../assets/football1.mp4";
import vedio6 from "../assets/football.mp4";
import vedio7 from "../assets/football2.mp4";
import vedio8 from "../assets/badminton-2.mp4";
import vedio9 from "../assets/badmintom-1.mp4";
import vedio10 from "../assets/badminton-3.mp4";
import vedio11 from "../assets/cricket-12.mp4";

import {
    X, ChevronRight, ChevronLeft, Target, Shield, Zap,
    Lock, Play, Pause, Trophy, Activity, Award,
    Volume2, VolumeX
} from "lucide-react";


const sportsContent = [
    {
        id: 1,
        title: "Cricket",
        desc: "Experience the gentleman's game. From thunderous sixes to legendary spells.",
        info: "Cricket improves endurance, hand-eye coordination, and team spirit.",
        benefits: ["Full Body Workout", "Strategic Thinking", "High Agility"],
        start: "09:00", end: "10:30",
        mainVideo: vedio2,
        galleryVideos: [
            vedio3,
            vedio11,
        ],
        color: "bg-white",
        text: "text-black",
        details: "Professional turf pitches with international standard floodlighting and bowling machines."
    },
    {
        id: 2,
        title: "Football",
        desc: "The world's most beautiful game. Feel the adrenaline of the crowd.",
        info: "Football is the ultimate cardio challenge that builds strength and speed.",
        benefits: ["Cardio Health", "Lower Body Strength", "Social Bonding"],
        start: "19:00", end: "20:30",
        mainVideo: vedio5,
        galleryVideos: [
            vedio6,
            vedio7,
        ],
        color: "bg-black",
        text: "text-white",
        details: "FIFA-standard synthetic grass fields available for 5-a-side and 7-a-side matches."
    },
    {
        id: 3,
        title: "Badminton",
        desc: "Speed, agility, and power. Master the shuttlecock in the fastest sport.",
        info: "Fastest racket sport that keeps your reflexes sharp.",
        benefits: ["Reflex Action", "Weight Loss", "Flexibility"],
        start: "14:00", end: "15:30",
        mainVideo: vedio8,
        galleryVideos: [
            vedio9,
            vedio10,
        ],
        color: "bg-orange-400",
        text: "text-black",
        details: "Yonex-approved synthetic indoor courts with shadow-less lighting and climate control."
    },
];

const ExploreModal = ({ sport, onClose, isMuted, setIsMuted }) => {
    const [currentVid, setCurrentVid] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [bookingNotice, setBookingNotice] = useState(false);
    const videoRef = useRef(null);
    const navigate = useNavigate();

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) videoRef.current.pause();
            else videoRef.current.play();
            setIsPlaying(!isPlaying);
        }
    };

    const nextVid = () => {
        setCurrentVid((prev) => (prev + 1) % sport.galleryVideos.length);
        setIsPlaying(true);
    };

    const prevVid = () => {
        setCurrentVid((prev) => (prev === 0 ? sport.galleryVideos.length - 1 : prev - 1));
        setIsPlaying(true);
    };

    const checkTime = () => {
        const now = new Date();
        const current = now.getHours() * 60 + now.getMinutes();
        const [sH, sM] = sport.start.split(':').map(Number);
        const [eH, eM] = sport.end.split(':').map(Number);
        const start = sH * 60 + sM;
        const end = eH * 60 + eM;

        if (current >= start && current <= end) {
            navigate("/booking");
        } else {
            setBookingNotice(true);
            setTimeout(() => setBookingNotice(false), 4000);
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6">
            <button onClick={onClose} className="absolute top-8 right-8 text-white hover:text-orange-400 z-[110]"><X size={40} /></button>
            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="relative rounded-[2rem] overflow-hidden h-[400px] md:h-[500px] border border-white/10 shadow-2xl bg-zinc-900">
                    <AnimatePresence mode="wait">
                        <motion.video
                            key={currentVid}
                            ref={videoRef}
                            src={sport.galleryVideos[currentVid]}
                            autoPlay
                            loop
                            muted={isMuted}
                            className="w-full h-full object-cover"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                    </AnimatePresence>

                    <div className="absolute bottom-6 left-6 flex items-center gap-4 z-20">
                        <button onClick={togglePlay} className="bg-orange-400 text-black p-3 rounded-full hover:bg-white transition-all">
                            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                        </button>
                        <button onClick={() => setIsMuted(!isMuted)} className="bg-white/20 text-white p-3 rounded-full hover:bg-orange-400 transition-all backdrop-blur-md border border-white/10">
                            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                        </button>
                    </div>

                    <button onClick={prevVid} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-orange-400 transition-all text-white"><ChevronLeft /></button>
                    <button onClick={nextVid} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full hover:bg-orange-400 transition-all text-white"><ChevronRight /></button>
                </div>
                <div className="text-white space-y-6">
                    <h2 className="text-6xl font-black italic text-orange-400 uppercase tracking-tighter">{sport.title}</h2>
                    <p className="text-xl text-zinc-400 leading-relaxed font-light">"{sport.details}"</p>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-zinc-900 p-4 rounded-2xl border border-white/5 text-center">
                            <Target className="mx-auto text-orange-400 mb-2" size={20} />
                            <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Precision</p>
                        </div>
                        <div className="bg-zinc-900 p-4 rounded-2xl border border-white/5 text-center">
                            <Shield className="mx-auto text-orange-400 mb-2" size={20} />
                            <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Quality</p>
                        </div>
                        <div className="bg-zinc-900 p-4 rounded-2xl border border-white/5 text-center">
                            <Zap className="mx-auto text-orange-400 mb-2" size={20} />
                            <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Power</p>
                        </div>
                    </div>
                    <div className="relative pt-4">
                        <button
                            onClick={checkTime}
                            className="w-full bg-orange-400 text-black py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-orange-400/20"
                        >
                            Book a Session
                        </button>

                        {bookingNotice && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="absolute -bottom-16 left-0 w-full bg-red-600 text-white text-sm py-3 rounded-xl text-center shadow-lg"
                            >
                                Slot is currently closed. Please come during {sport.start} - {sport.end}
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Section = ({ sport, index, onExplore, isMuted, setIsMuted }) => (
    <section className="sticky top-0 h-screen w-full flex items-center justify-center bg-black overflow-hidden">
        <div className={`relative w-[96%] h-[92vh] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/10 ${sport.color} ${sport.text}`}>

            <button
                onClick={() => setIsMuted(!isMuted)}
                className="absolute top-10 right-10 z-50 bg-black/30 backdrop-blur-xl p-4 rounded-full border border-white/20 text-white hover:bg-orange-400 transition-all shadow-2xl"
            >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>

            <div className="absolute inset-0 z-0">
                <video autoPlay loop muted={isMuted} playsInline className="w-full h-full object-cover opacity-20 scale-105">
                    <source src={sport.mainVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <div className="relative z-10 h-full flex flex-col lg:flex-row items-center lg:items-end justify-between p-8 md:p-16 lg:p-24 gap-10">
                <div className="max-w-2xl w-full order-2 lg:order-1">
                    <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <span className="uppercase tracking-[0.5em] font-bold text-[10px] opacity-60 mb-3 block italic">Sport Elite Arena // 0{index + 1}</span>
                        <h2 className="text-5xl md:text-8xl lg:text-[100px] font-black mb-6 tracking-tighter italic leading-[0.9] uppercase">{sport.title}</h2>
                        <p className="text-sm md:text-lg opacity-80 leading-relaxed max-w-lg mb-8">{sport.desc}</p>
                    </motion.div>
                    <button onClick={() => onExplore(sport)} className="px-12 py-5 rounded-full font-black bg-black text-white hover:bg-orange-500 transition-all transform hover:scale-105 text-xs uppercase tracking-widest shadow-2xl">Explore More</button>
                </div>
                <motion.div initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="relative order-1 lg:order-2 w-full lg:w-[500px] h-[300px] md:h-[450px] lg:h-[580px] rounded-[2.5rem] overflow-hidden border-8 border-white/5 shadow-2xl shrink-0 group">
                    <video autoPlay loop muted={isMuted} playsInline className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                        <source src={sport.mainVideo} type="video/mp4" />
                    </video>
                </motion.div>
            </div>
        </div>
    </section>
);

export default function SportsDashboard() {
    const [selectedSport, setSelectedSport] = useState(null);
    const [isMuted, setIsMuted] = useState(true);

    return (
        <main className="bg-black text-white font-sans selection:bg-orange-400">
            <AnimatePresence>
                {selectedSport && (
                    <ExploreModal
                        sport={selectedSport}
                        isMuted={isMuted}
                        setIsMuted={setIsMuted}
                        onClose={() => setSelectedSport(null)}
                    />
                )}
            </AnimatePresence>

            <div className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute left-[10%] top-[25%] text-orange-400/20">
                        <Trophy size={80} strokeWidth={1} />
                    </motion.div>
                    <motion.div animate={{ y: [0, 25, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute right-[10%] top-[30%] text-orange-400/20">
                        <Activity size={80} strokeWidth={1} />
                    </motion.div>
                    <motion.div animate={{ y: [0, -30, 0] }} transition={{ duration: 4.5, repeat: Infinity }} className="absolute left-[15%] bottom-[20%] text-orange-400/20">
                        <Zap size={80} strokeWidth={1} />
                    </motion.div>
                </div>

                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }}>
                    <h1 className="text-white text-4xl md:text-7xl lg:text-8xl font-black italic tracking-tighter leading-none uppercase">
                        CHOOSE YOUR <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">SLOT</span>
                    </h1>
                    <p className="mt-8 text-zinc-500 tracking-[1.5em] text-[10px] font-black uppercase animate-pulse">Scroll to Dominate</p>
                </motion.div>
            </div>

            <div className="relative">
                {sportsContent.map((sport, index) => (
                    <Section
                        key={sport.id}
                        sport={sport}
                        index={index}
                        isMuted={isMuted}
                        setIsMuted={setIsMuted}
                        onExplore={setSelectedSport}
                    />
                ))}
            </div>
        </main>
    );
}