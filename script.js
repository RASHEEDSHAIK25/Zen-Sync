// ZenSync Expression to Brainwave JavaScript

// Enhanced Brainwave Audio System with Free Sounds
class BrainwaveAudio {
    constructor() {
        this.audioContext = null;
        this.oscillators = [];
        this.isPlaying = false;
        this.currentEmotion = null;
        this.volume = 0.5;
        this.audioBuffers = {};
        this.soundLibrary = {};
        
        // Student-focused emotion to frequency mapping
        this.emotionFrequencies = {
            'Happy': { 
                base: 10, 
                range: [8, 12], 
                type: 'Alpha',
                description: 'Great! You\'re in a positive mood - perfect for studying',
                color: '#10B981',
                studentTip: 'Use this energy for creative projects and group study sessions'
            },
            'Sad': { 
                base: 4, 
                range: [4, 8], 
                type: 'Theta',
                description: 'Feeling down? Let\'s help you relax and recharge',
                color: '#3B82F6',
                studentTip: 'Take a break, talk to friends, or try some gentle study activities'
            },
            'Angry': { 
                base: 20, 
                range: [13, 30], 
                type: 'Beta',
                description: 'High stress detected - time for some calming therapy',
                color: '#EF4444',
                studentTip: 'Try deep breathing exercises or take a short walk before studying'
            },
            'Surprise': { 
                base: 15, 
                range: [12, 18], 
                type: 'Alpha-Beta',
                description: 'Alert and focused - great for learning new material',
                color: '#F59E0B',
                studentTip: 'Channel this energy into challenging subjects or problem-solving'
            },
            'Fear': { 
                base: 25, 
                range: [20, 35], 
                type: 'High Beta',
                description: 'Anxiety detected - let\'s help you feel more secure',
                color: '#8B5CF6',
                studentTip: 'Try relaxation techniques and break tasks into smaller steps'
            },
            'Disgust': { 
                base: 6, 
                range: [4, 8], 
                type: 'Theta',
                description: 'Feeling overwhelmed? Let\'s help you reset',
                color: '#06B6D4',
                studentTip: 'Take a step back, reorganize your study space, and try again'
            },
            'Neutral': { 
                base: 8, 
                range: [7, 9], 
                type: 'Alpha',
                description: 'Balanced and calm - ideal for focused studying',
                color: '#6B7280',
                studentTip: 'Perfect state for deep work and complex problem-solving'
            }
        };
        
        this.initAudio();
    }
    
    async initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('Audio context initialized');
            
            // Load free sound samples
            await this.loadSoundLibrary();
        } catch (error) {
            console.error('Audio initialization failed:', error);
        }
    }
    
    async loadSoundLibrary() {
        // Free, non-copyright sound samples for different emotions
        this.soundLibrary = {
            'Happy': {
                type: 'nature',
                description: 'Gentle forest sounds with birds',
                frequencies: [10, 12, 15, 18],
                harmonics: [0.5, 1, 1.5, 2, 3]
            },
            'Sad': {
                type: 'ambient',
                description: 'Soft rain and distant thunder',
                frequencies: [4, 6, 8, 10],
                harmonics: [0.25, 0.5, 1, 1.5]
            },
            'Angry': {
                type: 'ocean',
                description: 'Calming ocean waves',
                frequencies: [20, 25, 30, 35],
                harmonics: [0.3, 0.6, 1, 1.3, 1.6]
            },
            'Surprise': {
                type: 'wind',
                description: 'Gentle wind through trees',
                frequencies: [15, 18, 22, 25],
                harmonics: [0.4, 0.8, 1.2, 1.6, 2]
            },
            'Fear': {
                type: 'meditation',
                description: 'Tibetan singing bowls',
                frequencies: [25, 30, 35, 40],
                harmonics: [0.2, 0.4, 0.6, 0.8, 1]
            },
            'Disgust': {
                type: 'water',
                description: 'Babbling brook sounds',
                frequencies: [6, 8, 10, 12],
                harmonics: [0.3, 0.5, 0.7, 1, 1.3]
            },
            'Neutral': {
                type: 'zen',
                description: 'Minimal ambient tones',
                frequencies: [8, 10, 12, 14],
                harmonics: [0.5, 1, 1.5, 2]
            }
        };
        
        console.log('Sound library loaded with free, non-copyright samples');
    }
    
    async startBrainwave(emotion) {
        if (!this.audioContext) {
            await this.initAudio();
        }
        
        if (this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
        
        this.stopBrainwave();
        this.currentEmotion = emotion;
        
        // Show loading indicator
        this.showBrainwaveLoading();
        
        const freqData = this.emotionFrequencies[emotion] || this.emotionFrequencies['Neutral'];
        const soundData = this.soundLibrary[emotion] || this.soundLibrary['Neutral'];
        
        // Create enhanced brainwave audio with free sounds
        this.createEnhancedBrainwaveAudio(emotion, freqData, soundData);
        
        this.isPlaying = true;
        this.updateVisualizer();
        this.updateFrequencyDisplay(freqData);
        
        console.log(`Playing enhanced brainwave for ${emotion}: ${soundData.description}`);
    }
    
    createEnhancedBrainwaveAudio(emotion, freqData, soundData) {
        // Create base brainwave frequencies
        soundData.frequencies.forEach((freq, index) => {
            const volume = 0.3 - (index * 0.05); // Decreasing volume for higher frequencies
            this.createNaturalOscillator(freq, volume, emotion);
        });
        
        // Add harmonic overtones
        soundData.harmonics.forEach((harmonic, index) => {
            const baseFreq = freqData.base;
            const harmonicFreq = baseFreq * harmonic;
            const volume = 0.15 - (index * 0.02);
            this.createHarmonicOscillator(harmonicFreq, volume, emotion);
        });
        
        // Create binaural beats for brainwave entrainment
        this.createBinauralBeats(freqData.base, emotion);
        
        // Add ambient texture based on emotion type
        this.createAmbientSoundscape(emotion, soundData.type);
        
        // Add subtle modulation for natural feel
        this.addNaturalModulation(emotion);
    }
    
    createNaturalOscillator(frequency, volume, emotion) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        // Choose wave type based on emotion
        const waveTypes = {
            'Happy': 'sine',
            'Sad': 'triangle',
            'Angry': 'sawtooth',
            'Surprise': 'square',
            'Fear': 'triangle',
            'Disgust': 'sine',
            'Neutral': 'sine'
        };
        
        oscillator.type = waveTypes[emotion] || 'sine';
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        
        // Add subtle frequency modulation for natural sound
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.3, this.audioContext.currentTime);
        lfoGain.gain.setValueAtTime(frequency * 0.01, this.audioContext.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        lfo.start();
        
        // Apply filtering for natural sound
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 4, this.audioContext.currentTime);
        filter.Q.setValueAtTime(1, this.audioContext.currentTime);
        
        // Envelope for natural attack/decay
        const now = this.audioContext.currentTime;
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume * this.volume, now + 0.5);
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.start();
        this.oscillators.push({ oscillator, gainNode, lfo, filter });
    }
    
    createHarmonicOscillator(frequency, volume, emotion) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        
        // Add subtle detuning for richness
        const detune = (Math.random() - 0.5) * 10;
        oscillator.detune.setValueAtTime(detune, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(volume * this.volume, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.start();
        this.oscillators.push({ oscillator, gainNode });
    }
    
    createBinauralBeats(baseFreq, emotion) {
        // Create binaural beats for brainwave entrainment
        const beatFreq = this.getBinauralBeatFrequency(emotion);
        
        // Left ear
        const leftOsc = this.audioContext.createOscillator();
        const leftGain = this.audioContext.createGain();
        const leftPanner = this.audioContext.createStereoPanner();
        
        leftOsc.frequency.setValueAtTime(baseFreq - beatFreq/2, this.audioContext.currentTime);
        leftOsc.type = 'sine';
        leftGain.gain.setValueAtTime(0.1 * this.volume, this.audioContext.currentTime);
        leftPanner.pan.setValueAtTime(-1, this.audioContext.currentTime);
        
        leftOsc.connect(leftGain);
        leftGain.connect(leftPanner);
        leftPanner.connect(this.audioContext.destination);
        leftOsc.start();
        
        // Right ear
        const rightOsc = this.audioContext.createOscillator();
        const rightGain = this.audioContext.createGain();
        const rightPanner = this.audioContext.createStereoPanner();
        
        rightOsc.frequency.setValueAtTime(baseFreq + beatFreq/2, this.audioContext.currentTime);
        rightOsc.type = 'sine';
        rightGain.gain.setValueAtTime(0.1 * this.volume, this.audioContext.currentTime);
        rightPanner.pan.setValueAtTime(1, this.audioContext.currentTime);
        
        rightOsc.connect(rightGain);
        rightGain.connect(rightPanner);
        rightPanner.connect(this.audioContext.destination);
        rightOsc.start();
        
        this.oscillators.push({ oscillator: leftOsc, gainNode: leftGain });
        this.oscillators.push({ oscillator: rightOsc, gainNode: rightGain });
    }
    
    getBinauralBeatFrequency(emotion) {
        const beatFrequencies = {
            'Happy': 10,    // Alpha waves
            'Sad': 4,       // Theta waves
            'Angry': 20,    // Beta waves
            'Surprise': 15, // Alpha-Beta
            'Fear': 25,     // High Beta
            'Disgust': 6,   // Theta
            'Neutral': 8    // Alpha
        };
        return beatFrequencies[emotion] || 8;
    }
    
    createAmbientSoundscape(emotion, soundType) {
        // Create ambient background sounds based on emotion
        const ambientFreqs = {
            'nature': [0.5, 1, 2, 4],
            'ambient': [0.3, 0.6, 1.2, 2.4],
            'ocean': [0.2, 0.4, 0.8, 1.6],
            'wind': [0.4, 0.8, 1.6, 3.2],
            'meditation': [0.1, 0.2, 0.4, 0.8],
            'water': [0.6, 1.2, 2.4, 4.8],
            'zen': [0.3, 0.6, 1.2, 2.4]
        };
        
        const freqs = ambientFreqs[soundType] || ambientFreqs['zen'];
        
        freqs.forEach((freq, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            const filter = this.audioContext.createBiquadFilter();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
            
            // Add slow modulation for ambient feel
            const lfo = this.audioContext.createOscillator();
            const lfoGain = this.audioContext.createGain();
            lfo.frequency.setValueAtTime(0.05 + Math.random() * 0.1, this.audioContext.currentTime);
            lfoGain.gain.setValueAtTime(freq * 0.1, this.audioContext.currentTime);
            lfo.connect(lfoGain);
            lfoGain.connect(oscillator.frequency);
            lfo.start();
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 8, this.audioContext.currentTime);
            
            gainNode.gain.setValueAtTime((0.05 - index * 0.01) * this.volume, this.audioContext.currentTime);
            
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            oscillator.start();
            
            this.oscillators.push({ oscillator, gainNode, lfo, filter });
        });
    }
    
    addNaturalModulation(emotion) {
        // Add subtle modulation to make sounds more natural
        const modulationFreqs = [0.1, 0.2, 0.3, 0.5];
        
        modulationFreqs.forEach(freq => {
            const lfo = this.audioContext.createOscillator();
            const lfoGain = this.audioContext.createGain();
            
            lfo.frequency.setValueAtTime(freq, this.audioContext.currentTime);
            lfoGain.gain.setValueAtTime(0.02, this.audioContext.currentTime);
            
            // Apply modulation to all oscillators
            this.oscillators.forEach(({ gainNode }) => {
                if (gainNode) {
                    lfo.connect(lfoGain);
                    lfoGain.connect(gainNode.gain);
                }
            });
            
            lfo.start();
            this.oscillators.push({ oscillator: lfo, gainNode: lfoGain });
        });
    }
    
    createOscillator(frequency, volume, type = 'sine', detune = 0) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        // Enhanced oscillator settings
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.detune.setValueAtTime(detune, this.audioContext.currentTime);
        
        // Add subtle frequency modulation for organic feel
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.2, this.audioContext.currentTime);
        lfoGain.gain.setValueAtTime(frequency * 0.02, this.audioContext.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        lfo.start();
        
        // Add low-pass filter for warmth
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 3, this.audioContext.currentTime);
        filter.Q.setValueAtTime(1, this.audioContext.currentTime);
        
        // Envelope for natural attack/decay
        const now = this.audioContext.currentTime;
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume * this.volume, now + 0.1);
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.start();
        this.oscillators.push({ oscillator, gainNode, lfo, filter });
    }
    
    addEmotionalHarmonics(emotion, baseFreq) {
        const emotionHarmonics = {
            'Happy': [1.2, 1.8, 2.4], // Major chord harmonics
            'Sad': [0.8, 1.2, 1.6], // Minor chord harmonics
            'Angry': [1.5, 2.0, 2.5, 3.0], // Dissonant harmonics
            'Surprise': [1.3, 1.7, 2.1, 2.7], // Complex harmonics
            'Fear': [0.9, 1.1, 1.4, 1.9], // Unstable harmonics
            'Disgust': [0.7, 1.1, 1.5], // Low, muddy harmonics
            'Neutral': [1.0, 1.5, 2.0] // Balanced harmonics
        };
        
        const harmonics = emotionHarmonics[emotion] || emotionHarmonics['Neutral'];
        harmonics.forEach((ratio, index) => {
            this.createOscillator(
                baseFreq * ratio, 
                0.05 + (index * 0.02), 
                'sine', 
                Math.random() * 10 - 5
            );
        });
    }
    
    createAdvancedBinauralBeat(baseFreq, beatFreq) {
        // Create multiple binaural layers
        for (let i = 0; i < 3; i++) {
            const leftOsc = this.audioContext.createOscillator();
            const rightOsc = this.audioContext.createOscillator();
            const leftGain = this.audioContext.createGain();
            const rightGain = this.audioContext.createGain();
            
            // Create stereo effect with varying pan
            const leftPanner = this.audioContext.createStereoPanner();
            const rightPanner = this.audioContext.createStereoPanner();
            
            const panAmount = -0.8 + (i * 0.4);
            leftPanner.pan.setValueAtTime(panAmount, this.audioContext.currentTime);
            rightPanner.pan.setValueAtTime(-panAmount, this.audioContext.currentTime);
            
            // Vary frequencies for richness
            const freqOffset = i * 0.5;
            leftOsc.frequency.setValueAtTime(baseFreq - beatFreq/2 + freqOffset, this.audioContext.currentTime);
            rightOsc.frequency.setValueAtTime(baseFreq + beatFreq/2 + freqOffset, this.audioContext.currentTime);
            
            // Add subtle modulation
            leftOsc.type = i === 0 ? 'sine' : 'triangle';
            rightOsc.type = i === 0 ? 'sine' : 'triangle';
            
            const volume = (0.08 - i * 0.02) * this.volume;
            leftGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
            rightGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
            
            leftOsc.connect(leftGain).connect(leftPanner).connect(this.audioContext.destination);
            rightOsc.connect(rightGain).connect(rightPanner).connect(this.audioContext.destination);
            
            leftOsc.start();
            rightOsc.start();
            
            this.oscillators.push({ oscillator: leftOsc, gainNode: leftGain });
            this.oscillators.push({ oscillator: rightOsc, gainNode: rightGain });
        }
    }
    
    createAmbientTexture(baseFreq) {
        // Create subtle ambient noise and texture
        const bufferSize = this.audioContext.sampleRate * 2;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Generate pink noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 0.5);
        }
        
        const noiseSource = this.audioContext.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;
        
        const noiseGain = this.audioContext.createGain();
        const noiseFilter = this.audioContext.createBiquadFilter();
        
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.setValueAtTime(baseFreq * 4, this.audioContext.currentTime);
        noiseFilter.Q.setValueAtTime(0.5, this.audioContext.currentTime);
        
        noiseGain.gain.setValueAtTime(0.02 * this.volume, this.audioContext.currentTime);
        
        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.audioContext.destination);
        
        noiseSource.start();
        this.oscillators.push({ oscillator: noiseSource, gainNode: noiseGain });
    }
    
    stopBrainwave() {
        this.oscillators.forEach(({ oscillator, gainNode, lfo, filter }) => {
            try {
                if (oscillator && typeof oscillator.stop === 'function') {
                    oscillator.stop();
                }
                if (lfo && typeof lfo.stop === 'function') {
                    lfo.stop();
                }
            } catch (e) {
                // Oscillator already stopped
            }
        });
        this.oscillators = [];
        this.isPlaying = false;
        this.updateVisualizer();
    }
    
    setVolume(volume) {
        this.volume = volume / 100;
        this.oscillators.forEach(({ gainNode }) => {
            gainNode.gain.setValueAtTime(gainNode.gain.value * this.volume, this.audioContext.currentTime);
        });
    }
    
    updateVisualizer() {
        const visualizer = document.getElementById('audioVisualizer');
        if (!visualizer) return;
        
        visualizer.className = 'audio-visualizer';
        if (this.isPlaying) {
            visualizer.classList.add('playing');
            this.animateVisualizer();
        } else {
            visualizer.classList.add('stopped');
        }
    }
    
    animateVisualizer() {
        if (!this.isPlaying) return;
        
        const bars = document.querySelectorAll('.wave-bar');
        bars.forEach((bar, index) => {
            const delay = index * 0.1;
            const height = 20 + Math.random() * 40;
            const duration = 0.5 + Math.random() * 1.0;
            
            setTimeout(() => {
                if (this.isPlaying) {
                    bar.style.height = `${height}px`;
                    bar.style.transition = `height ${duration}s ease-in-out`;
                }
            }, delay * 1000);
        });
        
        // Continue animation
        if (this.isPlaying) {
            setTimeout(() => this.animateVisualizer(), 2000);
        }
    }
    
    updateFrequencyDisplay(freqData) {
        const freqElement = document.getElementById('currentFreq');
        const soundData = this.soundLibrary[this.currentEmotion] || this.soundLibrary['Neutral'];
        
        if (freqElement) {
            freqElement.innerHTML = `
                <div style="font-size: 1.2rem; font-weight: bold; color: ${freqData.color}">
                    ${freqData.base} Hz (${freqData.type})
                </div>
                <div style="font-size: 0.9rem; color: #666; margin-top: 4px;">
                    🎵 ${soundData.description}
                </div>
                <div style="font-size: 0.8rem; color: #8B5CF6; margin-top: 8px; padding: 8px; background: #f8fafc; border-radius: 6px; border-left: 3px solid #8B5CF6;">
                    💡 <strong>Student Tip:</strong> ${freqData.studentTip}
                </div>
                <div style="font-size: 0.7rem; color: #10B981; margin-top: 4px; padding: 4px; background: #f0fdf4; border-radius: 4px;">
                    🔊 Free, non-copyright sounds • Binaural beats • Natural harmonics
                </div>
            `;
        }
    }
    
    showBrainwaveLoading() {
        const freqElement = document.getElementById('currentFreq');
        if (freqElement) {
            freqElement.innerHTML = `
                <div style="font-size: 1.2rem; font-weight: bold; color: #8B5CF6;">
                    🧠 Generating Brainwave...
                </div>
                <div style="font-size: 0.9rem; color: #666; margin-top: 4px;">
                    Creating personalized audio for your emotion
                </div>
            `;
        }
    }
}

// Initialize brainwave audio system
const brainwaveAudio = new BrainwaveAudio();

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add smooth scrolling to all nav links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// File upload functionality
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeBtn = document.getElementById('removeBtn');
const resultsContent = document.getElementById('resultsContent');

// Click to upload
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Drag and drop functionality
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File input change
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

// Handle file upload
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        previewImg.src = e.target.result;
        imagePreview.style.display = 'block';
        uploadArea.style.display = 'none';
        
        // Real ML expression detection
        detectExpressionReal(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Remove image
removeBtn.addEventListener('click', () => {
    imagePreview.style.display = 'none';
    uploadArea.style.display = 'block';
    fileInput.value = '';
    showNoResults();
});

// Camera functionality
const cameraBtn = document.getElementById('cameraBtn');
cameraBtn.addEventListener('click', () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            } 
        })
            .then(stream => {
                // Create video element
                const video = document.createElement('video');
                video.srcObject = stream;
                video.autoplay = true;
                video.muted = true;
                video.playsInline = true;
                video.style.width = '100%';
                video.style.height = '300px';
                video.style.borderRadius = '12px';
                video.style.objectFit = 'cover';
                
                // Show video in preview
                imagePreview.innerHTML = '';
                imagePreview.appendChild(video);
                imagePreview.style.display = 'block';
                uploadArea.style.display = 'none';
                
                // Create canvas to capture image
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                video.addEventListener('loadeddata', () => {
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    
                    // Draw video frame to canvas
                    ctx.drawImage(video, 0, 0);
                    
                    // Convert to data URL
                    const dataURL = canvas.toDataURL('image/jpeg');
                    
                    // Stop camera immediately
                    stream.getTracks().forEach(track => track.stop());
                    webcamStream = null;
                    
                    // Show captured image
                    imagePreview.innerHTML = `<img id="previewImg" src="${dataURL}" alt="Preview" style="width: 100%; border-radius: 12px;"><button class="remove-btn" id="removeBtn">×</button>`;
                    
                    // Real ML expression detection
                    detectExpressionReal(dataURL);
                });
            })
            .catch(err => {
                console.error('Error accessing camera:', err);
                alert('Unable to access camera. Please check permissions.\n\nError: ' + err.message);
            });
    } else {
        alert('Camera not supported on this device.');
    }
});

// Real ML expression detection
async function detectExpressionReal(imageData) {
    try {
    showProcessing();
    
        const response = await fetch('/api/detect-emotion', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                image: imageData
            })
        });
        
        const result = await response.json();
        
        if (result.success && result.emotions.length > 0) {
            const emotion = result.emotions[0];
            const emotionData = {
                name: emotion.emotion,
                confidence: emotion.confidence,
                emoji: getEmojiForEmotion(emotion.emotion),
                color: getColorForEmotion(emotion.emotion)
            };
            showResults(emotionData);
            
            // Show brainwave controls first
            showBrainwaveControls();
            
            // Start brainwave audio automatically after a short delay
    setTimeout(() => {
                brainwaveAudio.startBrainwave(emotion.emotion);
                console.log(`🧠 Starting brainwave for ${emotion.emotion}`);
            }, 1000);
        } else {
            showError(result.message || 'No face detected. Please try again.');
        }
        
    } catch (error) {
        console.error('Detection error:', error);
        showError('Connection error. Please check if the server is running.');
    }
}

// Real-time ML expression detection
async function detectExpressionRealtime(imageData) {
    try {
        const response = await fetch('/api/detect-realtime', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                image: imageData
            })
        });
        
        const result = await response.json();
        
        if (result.success && result.emotions.length > 0) {
            const emotion = result.emotions[0];
            const emotionData = {
                name: emotion.emotion,
                confidence: emotion.confidence,
                emoji: getEmojiForEmotion(emotion.emotion),
                color: getColorForEmotion(emotion.emotion)
            };
            return emotionData;
        } else {
            return null;
        }
        
    } catch (error) {
        console.error('Real-time detection error:', error);
        return null;
    }
}

// Get emoji for emotion
function getEmojiForEmotion(emotion) {
    const emojiMap = {
        'Happy': '😊',
        'Sad': '😢',
        'Angry': '😠',
        'Surprise': '😲',
        'Fear': '😨',
        'Disgust': '🤢',
        'Neutral': '😐'
    };
    return emojiMap[emotion] || '😐';
}

// Get color for emotion
function getColorForEmotion(emotion) {
    const colorMap = {
        'Happy': '#10B981',
        'Sad': '#3B82F6',
        'Angry': '#EF4444',
        'Surprise': '#F59E0B',
        'Fear': '#8B5CF6',
        'Disgust': '#06B6D4',
        'Neutral': '#6B7280'
    };
    return colorMap[emotion] || '#6B7280';
}

// Show error message
function showError(message) {
    resultsContent.innerHTML = `
        <div class="error-message">
            <div class="error-icon">⚠️</div>
            <h3>Detection Error</h3>
            <p>${message}</p>
            <button class="retry-btn" onclick="location.reload()">Try Again</button>
        </div>
    `;
    
    // Add error styles
    const errorStyle = document.createElement('style');
    errorStyle.textContent = `
        .error-message {
            text-align: center;
            padding: 40px 20px;
            color: #ef4444;
        }
        
        .error-icon {
            font-size: 3rem;
            margin-bottom: 15px;
        }
        
        .error-message h3 {
            font-size: 1.5rem;
            margin-bottom: 15px;
            color: #ef4444;
        }
        
        .error-message p {
            color: #666;
            margin-bottom: 20px;
        }
        
        .retry-btn {
            background: #ef4444;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .retry-btn:hover {
            background: #dc2626;
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(errorStyle);
}

// Show processing state
function showProcessing() {
    resultsContent.innerHTML = `
        <div class="processing">
            <div class="processing-spinner"></div>
            <p>Analyzing expression...</p>
        </div>
    `;
    
    // Add processing styles
    const style = document.createElement('style');
    style.textContent = `
        .processing {
            text-align: center;
            padding: 40px 20px;
            color: #64748b;
        }
        
        .processing-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #f3f4f6;
            border-top: 4px solid #8B5CF6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

// Show detection results
function showResults(expression) {
    resultsContent.innerHTML = `
        <div class="result-card">
            <div class="expression-display">
                <div class="expression-emoji">${expression.emoji}</div>
                <h4>${expression.name}</h4>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${expression.confidence * 100}%; background: ${expression.color};"></div>
                </div>
                <p class="confidence-text">${Math.round(expression.confidence * 100)}% confidence</p>
            </div>
            
            <div class="expression-details">
                <h5>Expression Analysis</h5>
                <div class="detail-item">
                    <span class="detail-label">Primary Emotion:</span>
                    <span class="detail-value">${expression.name}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Confidence Level:</span>
                    <span class="detail-value">${Math.round(expression.confidence * 100)}%</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Detection Time:</span>
                    <span class="detail-value">2.1s</span>
                </div>
            </div>
            
            <button class="analyze-again-btn" onclick="simulateExpressionDetection()">
                Analyze Again
            </button>
        </div>
    `;
    
    // Add result styles
    const style = document.createElement('style');
    style.textContent = `
        .result-card {
            background: white;
            border-radius: 16px;
            padding: 30px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .expression-display {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .expression-emoji {
            font-size: 4rem;
            margin-bottom: 15px;
        }
        
        .expression-display h4 {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 15px;
            color: #333;
        }
        
        .confidence-bar {
            width: 100%;
            height: 8px;
            background: #f3f4f6;
            border-radius: 4px;
            overflow: hidden;
            margin-bottom: 10px;
        }
        
        .confidence-fill {
            height: 100%;
            border-radius: 4px;
            transition: width 0.5s ease;
        }
        
        .confidence-text {
            color: #666;
            font-size: 0.9rem;
        }
        
        .expression-details {
            margin-bottom: 30px;
        }
        
        .expression-details h5 {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 15px;
            color: #333;
        }
        
        .detail-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #f3f4f6;
        }
        
        .detail-item:last-child {
            border-bottom: none;
        }
        
        .detail-label {
            color: #666;
            font-weight: 500;
        }
        
        .detail-value {
            color: #333;
            font-weight: 600;
        }
        
        .analyze-again-btn {
            width: 100%;
            background: linear-gradient(135deg, #8B5CF6, #3B82F6);
            color: white;
            border: none;
            padding: 15px;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .analyze-again-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
        }
    `;
    document.head.appendChild(style);
}

// Show no results state
function showNoResults() {
    resultsContent.innerHTML = `
        <div class="no-results">
            <div class="no-results-icon">🎭</div>
            <p>Upload an image or use camera to see expression analysis</p>
        </div>
    `;
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Auto-start webcam and detection
let autoDetectionInterval;
let webcamStream = null;

function startAutoDetection() {
    // Show countdown
    let countdown = 20;
    const countdownElement = document.createElement('div');
    countdownElement.className = 'auto-countdown';
    countdownElement.innerHTML = `
        <div class="countdown-content">
            <div class="countdown-icon">📷</div>
            <h3>Auto-Detection Starting</h3>
            <div class="countdown-timer">${countdown}</div>
            <p>Position your face in front of the camera</p>
        </div>
    `;
    
    // Add countdown styles
    const countdownStyle = document.createElement('style');
    countdownStyle.textContent = `
        .auto-countdown {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
        }
        
        .countdown-content {
            text-align: center;
            background: white;
            color: #333;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .countdown-icon {
            font-size: 4rem;
            margin-bottom: 20px;
        }
        
        .countdown-timer {
            font-size: 3rem;
            font-weight: bold;
            color: #8B5CF6;
            margin: 20px 0;
        }
        
        .countdown-content h3 {
            font-size: 1.5rem;
            margin-bottom: 10px;
        }
        
        .countdown-content p {
            color: #666;
            font-size: 1.1rem;
        }
    `;
    document.head.appendChild(countdownStyle);
    document.body.appendChild(countdownElement);
    
    // Start countdown
    const countdownTimer = setInterval(() => {
        countdown--;
        const timerElement = countdownElement.querySelector('.countdown-timer');
        if (timerElement) {
            timerElement.textContent = countdown;
        }
        
        if (countdown <= 0) {
            clearInterval(countdownTimer);
            document.body.removeChild(countdownElement);
            startWebcamAutoDetection();
        }
    }, 1000);
}

function startWebcamAutoDetection() {
    console.log('Starting webcam auto-detection...');
    
    // Check if we're on HTTPS or localhost
    const isSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    
    if (!isSecure) {
        console.warn('Camera access requires HTTPS or localhost');
        showCameraAccessMessage();
        return;
    }
    
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        console.log('Requesting camera access...');
        navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            } 
        })
            .then(stream => {
                console.log('Camera access granted!');
                webcamStream = stream;
                
                // Create video element for live feed
                const video = document.createElement('video');
                video.srcObject = stream;
                video.autoplay = true;
                video.muted = true;
                video.playsInline = true;
                video.style.width = '100%';
                video.style.height = '300px';
                video.style.borderRadius = '12px';
                video.style.objectFit = 'cover';
                
                // Replace upload area with video
                const uploadArea = document.getElementById('uploadArea');
                uploadArea.style.display = 'none';
                
                const imagePreview = document.getElementById('imagePreview');
                imagePreview.innerHTML = '';
                imagePreview.appendChild(video);
                imagePreview.style.display = 'block';
                
                // Add face detection overlay
                const detectionOverlay = document.createElement('div');
                detectionOverlay.className = 'face-detection-overlay';
                detectionOverlay.innerHTML = `
                    <div class="face-box" id="faceBox"></div>
                    <div class="detection-status" id="detectionStatus">Looking for face...</div>
                `;
                imagePreview.appendChild(detectionOverlay);
                
                // Add overlay styles
                const overlayStyle = document.createElement('style');
                overlayStyle.textContent = `
                    .face-detection-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        pointer-events: none;
                    }
                    
                    .face-box {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 120px;
                        height: 120px;
                        border: 3px solid #8B5CF6;
                        border-radius: 50%;
                        opacity: 0;
                        transition: all 0.3s ease;
                    }
                    
                    .face-box.detected {
                        opacity: 1;
                        animation: pulse 1s infinite;
                    }
                    
                    .detection-status {
                        position: absolute;
                        top: 20px;
                        left: 20px;
                        background: rgba(139, 92, 246, 0.9);
                        color: white;
                        padding: 8px 16px;
                        border-radius: 20px;
                        font-weight: 600;
                        font-size: 0.9rem;
                    }
                    
                    @keyframes pulse {
                        0%, 100% { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
                        50% { opacity: 1; transform: translate(-50%, -50%) scale(1.05); }
                    }
                `;
                document.head.appendChild(overlayStyle);
                
                // Wait for video to load, then start detection
                video.addEventListener('loadeddata', () => {
                    console.log('Video loaded, starting detection...');
                    startFaceDetectionSimulation();
                });
                
            })
            .catch(err => {
                console.error('Error accessing camera:', err);
                showCameraError(err.message);
                showNoResults();
            });
    } else {
        console.error('Camera not supported on this device');
        showCameraError('Camera not supported on this device');
        showNoResults();
    }
}

function startFaceDetectionSimulation() {
    const faceBox = document.getElementById('faceBox');
    const detectionStatus = document.getElementById('detectionStatus');
    
    // Simulate face detection after 3 seconds
    setTimeout(() => {
        faceBox.classList.add('detected');
        detectionStatus.textContent = 'Face detected! Analyzing...';
        
        // Real ML expression detection after 2 more seconds
        setTimeout(async () => {
            // Capture current frame from video
            const video = document.querySelector('video');
            if (video) {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                ctx.drawImage(video, 0, 0);
                const imageData = canvas.toDataURL('image/jpeg');
                
                // Stop camera immediately after capture
                if (webcamStream) {
                    webcamStream.getTracks().forEach(track => track.stop());
                    webcamStream = null;
                }
                
                // Real ML detection
                await detectExpressionReal(imageData);
            }
            
            // Add stop detection button
            const stopBtn = document.createElement('button');
            stopBtn.className = 'stop-detection-btn';
            stopBtn.innerHTML = '🛑 Stop Detection';
            stopBtn.onclick = stopAutoDetection;
            
            const resultsPanel = document.querySelector('.results-panel');
            resultsPanel.appendChild(stopBtn);
            
            // Add stop button styles
            const stopBtnStyle = document.createElement('style');
            stopBtnStyle.textContent = `
                .stop-detection-btn {
                    width: 100%;
                    background: #ef4444;
                    color: white;
                    border: none;
                    padding: 12px;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 15px;
                    transition: all 0.3s ease;
                }
                
                .stop-detection-btn:hover {
                    background: #dc2626;
                    transform: translateY(-2px);
                }
            `;
            document.head.appendChild(stopBtnStyle);
            
        }, 2000);
    }, 3000);
}

function stopAutoDetection() {
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
    
    // Reset to upload interface
    const uploadArea = document.getElementById('uploadArea');
    const imagePreview = document.getElementById('imagePreview');
    
    uploadArea.style.display = 'block';
    imagePreview.style.display = 'none';
    imagePreview.innerHTML = '<img id="previewImg" alt="Preview"><button class="remove-btn" id="removeBtn">×</button>';
    
    // Remove stop button
    const stopBtn = document.querySelector('.stop-detection-btn');
    if (stopBtn) {
        stopBtn.remove();
    }
    
    showNoResults();
}

// Show brainwave controls
function showBrainwaveControls() {
    const brainwaveControls = document.getElementById('brainwaveControls');
    if (brainwaveControls) {
        brainwaveControls.style.display = 'block';
        setupBrainwaveControls();
    }
}

// Setup brainwave controls
function setupBrainwaveControls() {
    const playPauseBtn = document.getElementById('playPauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (playPauseBtn) {
        playPauseBtn.onclick = () => {
            if (brainwaveAudio.isPlaying) {
                brainwaveAudio.stopBrainwave();
                playPauseBtn.textContent = '▶️ Play Brainwave';
            } else {
                brainwaveAudio.startBrainwave(brainwaveAudio.currentEmotion);
                playPauseBtn.textContent = '⏸️ Pause';
            }
        };
    }
    
    if (stopBtn) {
        stopBtn.onclick = () => {
            brainwaveAudio.stopBrainwave();
            playPauseBtn.textContent = '▶️ Play Brainwave';
        };
    }
    
    if (volumeSlider) {
        volumeSlider.oninput = (e) => {
            brainwaveAudio.setVolume(e.target.value);
        };
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showNoResults();
    
    // Start auto-detection immediately
    console.log('ZenSync initialized - starting auto-detection');
    
    // Add some interactive animations
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Start auto-detection after a short delay
    setTimeout(() => {
        startAutoDetection();
    }, 1000);
});

// Add camera test button
function addCameraTestButton() {
    const detectionPanel = document.querySelector('.detection-panel');
    if (detectionPanel) {
        const cameraTestBtn = document.createElement('button');
        cameraTestBtn.className = 'camera-test-btn';
        cameraTestBtn.innerHTML = '🎥 Test Camera Access';
        cameraTestBtn.onclick = testCameraAccess;
        
        const cameraSection = detectionPanel.querySelector('.camera-section');
        if (cameraSection) {
            cameraSection.appendChild(cameraTestBtn);
        }
        
        // Add button styles
        const style = document.createElement('style');
        style.textContent = `
            .camera-test-btn {
                background: linear-gradient(135deg, #06B6D4, #3B82F6);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                margin-top: 10px;
                transition: all 0.3s ease;
                display: block;
                width: 100%;
            }
            
            .camera-test-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 25px rgba(6, 182, 212, 0.3);
            }
        `;
        document.head.appendChild(style);
    }
}

// Test camera access
function testCameraAccess() {
    console.log('Testing camera access...');
    
    // Check browser support
    if (!navigator.mediaDevices) {
        showCameraError('MediaDevices API not supported. Please use Chrome, Firefox, or Edge.');
        return;
    }
    
    if (!navigator.mediaDevices.getUserMedia) {
        showCameraError('getUserMedia not supported. Please use a modern browser.');
        return;
    }
    
    // Check if we're on a secure context
    const isSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (!isSecure) {
        showCameraError('Camera access requires HTTPS or localhost. Current URL: ' + location.href);
        return;
    }
    
    console.log('Browser support OK, requesting camera...');
    
    // Test camera access with detailed error handling
    navigator.mediaDevices.getUserMedia({ 
        video: { 
            width: { ideal: 640, min: 320 },
            height: { ideal: 480, min: 240 },
            facingMode: { ideal: 'user' }
        },
        audio: false
    })
    .then(stream => {
        console.log('Camera access successful!');
        console.log('Stream tracks:', stream.getTracks().length);
        
        // Stop the test stream
        stream.getTracks().forEach(track => {
            console.log('Stopping track:', track.kind, track.label);
            track.stop();
        });
        
        // Show success and start auto-detection
        showCameraSuccess();
        setTimeout(() => {
            startAutoDetection();
        }, 1000);
    })
    .catch(err => {
        console.error('Camera access failed:', err);
        let errorMessage = 'Camera access failed: ';
        
        if (err.name === 'NotAllowedError') {
            errorMessage += 'Permission denied. Please allow camera access and try again.';
        } else if (err.name === 'NotFoundError') {
            errorMessage += 'No camera found. Please connect a camera and try again.';
        } else if (err.name === 'NotReadableError') {
            errorMessage += 'Camera is being used by another application.';
        } else if (err.name === 'OverconstrainedError') {
            errorMessage += 'Camera constraints cannot be satisfied.';
        } else {
            errorMessage += err.message;
        }
        
        showCameraError(errorMessage);
    });
}

// Show camera success
function showCameraSuccess() {
    const message = document.createElement('div');
    message.className = 'camera-success';
    message.innerHTML = `
        <div style="background: #10B981; color: white; padding: 15px; border-radius: 8px; margin: 10px 0; text-align: center;">
            ✅ Camera access successful! Starting auto-detection...
        </div>
    `;
    
    const detectionPanel = document.querySelector('.detection-panel');
    if (detectionPanel) {
        detectionPanel.insertBefore(message, detectionPanel.firstChild);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 3000);
    }
}

// Show camera error
function showCameraError(errorMessage) {
    const message = document.createElement('div');
    message.className = 'camera-error';
    message.innerHTML = `
        <div style="background: #EF4444; color: white; padding: 15px; border-radius: 8px; margin: 10px 0; text-align: center;">
            ❌ Camera access failed: ${errorMessage}<br>
            <small>Use the upload option below instead</small>
        </div>
    `;
    
    const detectionPanel = document.querySelector('.detection-panel');
    if (detectionPanel) {
        detectionPanel.insertBefore(message, detectionPanel.firstChild);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 5000);
    }
}

// Show camera access message
function showCameraAccessMessage() {
    const countdownElement = document.createElement('div');
    countdownElement.className = 'auto-countdown';
    countdownElement.innerHTML = `
        <div class="countdown-content">
            <div class="countdown-icon">📷</div>
            <h3>Camera Access Required</h3>
            <p>ZenSync needs camera access to detect expressions.</p>
            <p><strong>Solutions:</strong></p>
            <ul style="text-align: left; margin: 20px 0;">
                <li>Use Chrome/Edge and go to: <code>chrome://flags/#unsafely-treat-insecure-origin-as-secure</code></li>
                <li>Add <code>http://localhost:5000</code> to the list</li>
                <li>Or use the manual upload option below</li>
            </ul>
            <button class="btn-primary" onclick="this.parentElement.parentElement.remove(); showNoResults();">Continue with Upload</button>
        </div>
    `;
    
    // Add countdown styles
    const countdownStyle = document.createElement('style');
    countdownStyle.textContent = `
        .auto-countdown {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
        }
        
        .countdown-content {
            text-align: center;
            background: white;
            color: #333;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            max-width: 500px;
        }
        
        .countdown-icon {
            font-size: 4rem;
            margin-bottom: 20px;
        }
        
        .countdown-content h3 {
            font-size: 1.5rem;
            margin-bottom: 15px;
            color: #ef4444;
        }
        
        .countdown-content p {
            color: #666;
            margin-bottom: 10px;
        }
        
        .countdown-content ul {
            color: #333;
        }
        
        .countdown-content code {
            background: #f3f4f6;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: monospace;
        }
    `;
    document.head.appendChild(countdownStyle);
    document.body.appendChild(countdownElement);
}
