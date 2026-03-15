import React, { useState, useRef , useEffect  } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MapPin, AlertCircle, Info, Users, Clock, Lock } from 'lucide-react';
import logo from "../assets/vocture.png";

const countries = [
  { name: 'Pakistan', code: '+92', flag: '🇵🇰' },
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'UAE', code: '+971', flag: '🇦🇪' },
  { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
  { name: 'Australia', code: '+61', flag: '🇦🇺' },
  { name: 'UK', code: '+44', flag: '🇬🇧' },
  { name: 'USA', code: '+1', flag: '🇺🇸' },
];

const BookingPage = () => {

  // const TEST_MODE = true;

  const ticketRef = useRef(null);
  const [selectedSport, setSelectedSport] = useState(null);
  const [step, setStep] = useState(1);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showFullPopup, setShowFullPopup] = useState(false);
  const [customAlert, setCustomAlert] = useState({ show: false, message: '' });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [availableSeats, setAvailableSeats] = useState({
    cricket: 25,
    badminton: 20,
    football: 15
  });

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', city: '', date: '', day: '', accName: '', accNumber: '', seatNumber: ''
  });

  const sportsData = [
    { id: 'cricket', name: 'Cricket', code: 'CR', price: 3500, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800', time: "09:00 AM - 10:30 AM" },
    { id: 'badminton', name: 'Badminton', code: 'BD', price: 3000, image: './src/assets/bd-1.jpg', time: "02:00 PM - 03:30 PM" },
    { id: 'football', name: 'Football', code: 'FB', price: 2500, image: './src/assets/football.jpeg', time: "07:00 PM - 08:30 PM" }
  ];

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());

  const showAlert = (msg) => setCustomAlert({ show: true, message: msg });

  const isSlotOpen = (sportId) => {

    //  if (TEST_MODE) return true;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const timings = {
      cricket: { start: 9 * 60, end: 10 * 60 + 30 },     
      badminton: { start: 14 * 60, end: 15 * 60 + 30 },   
      football: { start: 19 * 60, end: 20 * 60 + 30 }
    };

    const slot = timings[sportId];
    return currentMinutes >= slot.start && currentMinutes <= slot.end;
  };

  const handleSportSelection = (sport) => {
    if (!isSlotOpen(sport.id)) {
      showAlert(`This slot is currently LOCKED. Booking for ${sport.name} is only available between ${sport.time}.`);
      return;
    }
    if (availableSeats[sport.id] <= 0) {
      setShowFullPopup(true);
    } else {
      setSelectedSport(sport);
    }
  };

  const validateForm = () => {
    const nameRegex = /^[a-zA-Z\s]{3,30}$/;
    const cityRegex = /^[a-zA-Z\s]{3,20}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!nameRegex.test(formData.name)) { showAlert("Please enter a valid Name."); return false; }
    if (formData.phone.length < 7) { showAlert("Please enter a valid Phone Number."); return false; }
    if (!cityRegex.test(formData.city)) { showAlert("Please enter a valid City name."); return false; }
    if (!emailRegex.test(formData.email)) { showAlert("Please enter a valid Email."); return false; }
    if (!formData.date) { showAlert("Please select a date."); return false; }
    return true;
  };

  const handleDateSelect = (day) => {
    const selectedDate = new Date(2026, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      showAlert("Invalid Date! Please select today or a future date.");
      return;
    }
    const month = (currentMonth + 1).toString().padStart(2, '0');
    const fullDate = `2026-${month}-${day.toString().padStart(2, '0')}`;
    setFormData({ ...formData, date: fullDate, day: selectedDate.toLocaleDateString('en-US', { weekday: 'long' }) });
  };

  const resetToHome = () => {
    setSelectedSport(null);
    setShowConfirmPopup(false);
    setShowFullPopup(false);
    setStep(1);
    setFormData({ name: '', email: '', phone: '', city: '', date: '', day: '', accName: '', accNumber: '', seatNumber: '' });
  };

  const isPaymentValid = formData.accName.trim().length > 2 && formData.accNumber.trim().length > 5;

  const fetchSeats = async () => {
    try {
      const response = await fetch(` http://localhost:4000/available-seats`);
      const data = await response.json();
      setAvailableSeats(data);
    } catch (error) {
      console.error("Seats could not be loaded:", error);
    }
  };

  useEffect(() => {
    fetchSeats();
  }, []);

  const submitBooking = async () => {
    const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 4));
    const randomNumber = Math.floor(100 + Math.random() * 900);
    const generatedSeat = `${selectedSport.code}-${randomLetter}${randomNumber}`;

    const finalData = {
      ...formData,
      seatNumber: generatedSeat,
      countryCode: selectedCountry.code,
      sportName: selectedSport.name,
      price: selectedSport.price,
      paymentMethod: paymentMethod,
    };

    try {
      const response = await fetch(`${BASE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalData)
      });

      const result = await response.json();

      if (response.ok) {
        setFormData(prev => ({ ...prev, seatNumber: generatedSeat }));

        await fetchSeats(); 
        
        setStep(4);
      } else {
        showAlert(result.message || "Booking failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      showAlert("You are not connect to the Server. Please try again later.");
    }
  };

  
  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans selection:bg-orange-400">

      <AnimatePresence>
        {showFullPopup && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-950 border border-red-500/40 p-10 rounded-[2.5rem] max-w-sm w-full text-center shadow-2xl">
              <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="text-red-500" size={40} />
              </div>
              <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter">Seats Full!</h3>
              <p className="text-zinc-400 font-bold mb-8">Try the next time, all slots for this sport have been filled.</p>
              <button onClick={() => setShowFullPopup(false)} className="w-full bg-red-500 text-white font-black py-4 rounded-xl uppercase hover:bg-white hover:text-black transition-all">Close</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {customAlert.show && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-zinc-950 border border-orange-500/40 p-8 rounded-[2rem] max-w-sm w-full text-center shadow-2xl">
              <Info className="text-orange-500 mx-auto mb-4" size={40} />
              <h3 className="text-white font-black uppercase italic mb-2 tracking-widest">Access Denied</h3>
              <p className="text-zinc-400 font-bold mb-6">{customAlert.message}</p>
              <button onClick={() => setCustomAlert({ show: false, message: '' })} className="w-full bg-orange-500 text-black font-black py-3 rounded-xl uppercase hover:bg-white transition-all">Understood</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-10">
        <h1 className="text-5xl font-black text-orange-400 italic tracking-tighter">PRO ARENA</h1>
        <p className="text-zinc-500 text-xs font-black tracking-[0.5em] uppercase mt-2">Book Your Slot Now</p>
      </motion.header>

      {!selectedSport && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {sportsData.map(sport => {
            const left = availableSeats[sport.id];
            const isOpen = isSlotOpen(sport.id);

            return (
              <motion.div whileHover={{ y: -5 }} key={sport.id} className="bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-800 p-4 shadow-xl relative">
                <div className="absolute top-6 right-6 z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                  <Users size={14} className="text-orange-400" />
                  <span className="text-xs font-black uppercase">{left} Left</span>
                </div>

                <div className={`absolute top-20 right-6 z-10 px-3 py-1 rounded-lg flex items-center gap-2 border ${isOpen ? 'bg-green-500/20 border-green-500 text-green-500' : 'bg-red-500/20 border-red-500 text-red-500'}`}>
                  {isOpen ? <Clock size={12} /> : <Lock size={12} />}
                  <span className="text-[10px] font-black uppercase tracking-tighter">{sport.time}</span>
                </div>

                <img src={sport.image} className={`h-44 w-full object-cover rounded-[2rem] mb-4 ${!isOpen && 'grayscale opacity-50'}`} alt={sport.name} />
                <h2 className="text-2xl font-black uppercase italic px-2">{sport.name}</h2>
                <p className="text-orange-400 font-bold mb-4 tracking-widest italic px-2">Rs. {sport.price}</p>

                <button
                  onClick={() => handleSportSelection(sport)}
                  className={`w-full py-4 rounded-2xl font-black uppercase transition-all ${left > 0 && isOpen ? 'bg-orange-400 text-black hover:bg-white' : 'bg-zinc-800 text-zinc-600'}`}
                >
                  {left <= 0 ? 'Sold Out' : !isOpen ? 'Locked' : 'Select Slot'}
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      <AnimatePresence>
        {selectedSport && step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black z-50 overflow-y-auto p-4 md:p-10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 bg-zinc-950 p-8 rounded-[3rem] border border-zinc-800 shadow-2xl">
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <h2 className="text-3xl font-black italic text-orange-400 uppercase tracking-tighter">Booking Details</h2>
                  <button onClick={() => setSelectedSport(null)} className="text-zinc-500 text-xs font-black uppercase tracking-widest hover:text-white transition-colors">← Go Back</button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-zinc-900/50 p-3 px-5 rounded-2xl border-2 border-orange-400/20">
                    <label className="text-[10px] text-orange-500 font-black uppercase tracking-widest">Selected Slot</label>
                    <input type="text" value={selectedSport.name} readOnly className="bg-transparent w-full outline-none text-lg font-black italic uppercase text-white" />
                  </div>

                  <div className="bg-zinc-900 p-3 px-5 rounded-2xl border border-zinc-800 focus-within:border-orange-400">
                    <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Full Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value.replace(/[^a-zA-Z\s]/g, "") })} className="bg-transparent w-full outline-none text-lg font-bold" placeholder="Letters only" />
                  </div>

                  <div className="flex gap-2 relative">
                    <button onClick={() => setIsCountryOpen(!isCountryOpen)} className="bg-zinc-900 h-full p-3 px-4 rounded-2xl border border-zinc-800 flex items-center gap-3 hover:border-orange-400">
                      <span className="text-2xl">{selectedCountry.flag}</span>
                      <span className="font-black">{selectedCountry.code}</span>
                    </button>
                    {isCountryOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-zinc-900 border border-zinc-800 rounded-2xl z-[100] max-h-60 overflow-y-auto shadow-2xl">
                        {countries.map(c => (
                          <div key={c.name} onClick={() => { setSelectedCountry(c); setIsCountryOpen(false); }} className="flex items-center gap-4 p-4 hover:bg-orange-400 group cursor-pointer">
                            <span className="text-2xl">{c.flag}</span>
                            <span className="text-sm font-black uppercase group-hover:text-black">{c.name} ({c.code})</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex-1 bg-zinc-900 p-3 px-5 rounded-2xl border border-zinc-800 focus-within:border-orange-400">
                      <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Phone Number</label>
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/[^0-9]/g, "") })} className="bg-transparent w-full outline-none text-lg font-bold" placeholder="Numbers only" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 p-3 px-5 rounded-2xl border border-zinc-800 focus-within:border-orange-400">
                      <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">City</label>
                      <input type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value.replace(/[^a-zA-Z\s]/g, "") })} className="bg-transparent w-full outline-none text-lg font-bold" placeholder="City Name" />
                    </div>
                    <div className="bg-zinc-900 p-3 px-5 rounded-2xl border border-zinc-800 focus-within:border-orange-400">
                      <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Email</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-transparent w-full outline-none text-lg font-bold" placeholder="example@mail.com" />
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900 p-5 rounded-[2rem] border border-zinc-800">
                  <div className="flex justify-between items-center mb-4 text-orange-400 font-black uppercase italic tracking-widest text-sm">
                    <button onClick={() => setCurrentMonth(Math.max(0, currentMonth - 1))}>←</button>
                    <span>{monthNames[currentMonth]} 2026</span>
                    <button onClick={() => setCurrentMonth(Math.min(11, currentMonth + 1))}>→</button>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: new Date(2026, currentMonth + 1, 0).getDate() }, (_, i) => i + 1).map(day => {
                      const month = (currentMonth + 1).toString().padStart(2, '0');
                      const isSelected = formData.date === `2026-${month}-${day.toString().padStart(2, '0')}`;
                      return (
                        <button key={day} onClick={() => handleDateSelect(day)} className={`py-3 rounded-xl font-bold text-sm transition-all ${isSelected ? 'bg-orange-400 text-black scale-110 shadow-lg' : 'bg-black/40 hover:border-zinc-500 border border-transparent'}`}>
                          {day}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between h-full">
                <div className="relative group h-[480px]">
                  <img src={selectedSport.image} className="rounded-[2.5rem] w-full h-full object-cover border-2 border-orange-400/20 shadow-2xl" alt="Selected Sport" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent rounded-[2.5rem]" />
                  <div className="absolute bottom-10 left-10">
                    <h3 className="text-6xl font-black italic uppercase leading-none tracking-tighter">{selectedSport.name}</h3>
                    <p className="text-orange-400 font-black text-2xl mt-4 tracking-widest italic uppercase">Rs. {selectedSport.price}</p>
                    <div className="mt-4 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full inline-block border border-white/20">
                      <span className="text-[10px] font-black uppercase tracking-widest">Seats Remaining: {availableSeats[selectedSport.id]}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => validateForm() && setShowConfirmPopup(true)} className="w-full bg-white text-black py-4 rounded-2xl font-black text-xl hover:bg-orange-400 transition-all mt-6 uppercase tracking-[0.2em] shadow-xl">Confirm Details</button>
              </div>
            </div>
          </motion.div>
        )}

        {showConfirmPopup && (
          <div className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-zinc-950 p-10 rounded-[3rem] max-w-md w-full border border-orange-500/20 text-center shadow-2xl">
              <AlertCircle size={64} className="text-orange-400 mx-auto mb-6" />
              <h2 className="text-2xl font-black uppercase italic mb-3 tracking-tighter">Are you sure?</h2>
              <div className="flex flex-col gap-4">
                <button onClick={() => { setShowConfirmPopup(false); setStep(2); }} className="w-full bg-orange-400 text-black py-3 mt-2 rounded-2xl font-black uppercase tracking-widest hover:bg-white transition-all">Continue to Payment</button>
                <button onClick={resetToHome} className="text-zinc-500 py-2 font-black uppercase tracking-widest hover:text-white transition-all text-sm border-t border-zinc-900 pt-4">Cancel & Exit</button>
              </div>
            </motion.div>
          </div>
        )}

        {(step === 2 || step === 3) && (
          <div className="fixed inset-0 bg-black/98 z-[100] flex items-center justify-center p-4 backdrop-blur-3xl">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-zinc-950 p-8 rounded-[2.5rem] max-w-md w-full border border-orange-500/30">
              {step === 2 ? (
                <div className="space-y-4">
                  <h2 className="text-2xl font-black italic uppercase text-center mb-6 tracking-tighter">Select Payment</h2>
                  {['Debit Card', 'EasyPaisa', 'JazzCash'].map(m => (
                    <button key={m} onClick={() => { setPaymentMethod(m); setStep(3); }} className="w-full p-5 bg-black rounded-xl border border-zinc-800 hover:border-orange-400 flex justify-between font-black uppercase tracking-widest transition-all">{m} <ChevronRight /></button>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <button onClick={() => setStep(2)} className="text-orange-400 text-xs font-bold underline mb-4 block uppercase tracking-widest">← Back</button>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-black uppercase ml-2 tracking-widest">Account Holder Name</label>
                    <input type="text" placeholder="Letters only" value={formData.accName}
                      onChange={(e) => setFormData({ ...formData, accName: e.target.value.replace(/[^a-zA-Z\s]/g, "") })}
                      className="w-full p-4 bg-black rounded-xl border border-zinc-800 outline-none focus:border-orange-400 font-bold" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-black uppercase ml-2 tracking-widest">Account Number</label>
                    <input type="text" placeholder="Digits only" value={formData.accNumber}
                      onChange={(e) => setFormData({ ...formData, accNumber: e.target.value.replace(/[^0-9]/g, "") })}
                      className="w-full p-4 bg-black rounded-xl border border-zinc-800 outline-none focus:border-orange-400 font-bold" required />
                  </div>
                  <button
                    disabled={!isPaymentValid}
                    onClick={submitBooking}
                    className={`w-full py-4 rounded-xl font-black uppercase text-lg mt-4 shadow-xl transition-all ${isPaymentValid ? 'bg-orange-400 text-black active:scale-95' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}>
                    Pay Rs. {selectedSport.price}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center p-4 backdrop-blur-3xl overflow-y-auto">
            <div ref={ticketRef} className="max-w-md w-full bg-white rounded-[3rem] overflow-hidden text-black shadow-2xl mb-6 border-[8px] border-white">
              <div className="bg-black p-6 text-center border-b-2 border-dashed border-zinc-300 relative">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
                  <span className="text-2xl font-black text-white italic uppercase tracking-tighter">Star Sport Club</span>
                </div>
                <p className="text-[8px] text-orange-500 font-bold tracking-[0.3em] uppercase">Premium Member Pass</p>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-black uppercase text-zinc-400 block tracking-widest">Member</span>
                  <span className="font-bold text-xl block">{formData.name}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-zinc-400 block tracking-widest">Sport</span>
                  <span className="font-bold text-xl block text-orange-600 uppercase italic">{selectedSport?.name}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-zinc-400 block tracking-widest">Seat</span>
                  <span className="text-4xl font-black italic tracking-tighter">{formData.seatNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-zinc-400 block tracking-widest">Date</span>
                  <span className="font-bold block">{formData.date}</span>
                </div>
              </div>

              <div className="bg-zinc-50 p-6 text-center border-t-2 border-dashed border-zinc-200">
                <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1 italic">Issued By:</p>
                <h3 className="text-sm font-black uppercase text-zinc-800 tracking-tighter">Star Sport Club</h3>
              </div>
            </div>

            <div className="max-w-md w-full space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-orange-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl active:scale-95"
              >Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingPage;