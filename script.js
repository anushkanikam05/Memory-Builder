/**
 * SYNTHETIC MEMORY BUILDER - CORE ENGINE
 */

const state = {
    isGenerating: false,
    audioOn: false,
    apiKey: "" // Optional: User can set this in console
};

const dom = {
    genBtn: document.getElementById('generateBtn'),
    btnText: document.getElementById('btnText'),
    btnLoader: document.getElementById('btnLoader'),
    inputCont: document.getElementById('inputContainer'),
    outputCont: document.getElementById('outputContainer'),
    narration: document.getElementById('outNarration'),
    title: document.getElementById('outTitle'),
    sound: document.getElementById('outSound'),
    visual: document.getElementById('outVisual'),
    music: document.getElementById('bgMusic'),
    muteBtn: document.getElementById('muteToggle')
};

// --- INITIALIZATION ---

dom.genBtn.addEventListener('click', handleGeneration);
document.getElementById('resetBtn').addEventListener('click', () => {
    dom.outputCont.classList.add('hidden');
    dom.inputCont.classList.remove('hidden');
    dom.inputCont.classList.add('fade-in');
});
document.getElementById('regenerateBtn').addEventListener('click', handleGeneration);

dom.muteBtn.addEventListener('click', () => {
    if(!state.audioOn) {
        dom.music.play();
        dom.muteBtn.innerText = "🔊 Audio On";
    } else {
        dom.music.pause();
        dom.muteBtn.innerText = "🔇 Audio Off";
    }
    state.audioOn = !state.audioOn;
});

// --- CORE LOGIC ---

async function handleGeneration() {
    if(state.isGenerating) return;
    
    const inputs = {
        loc: document.getElementById('loc').value || "a forgotten space",
        ppl: document.getElementById('ppl').value || "a silhouette",
        emo: document.getElementById('emo').value || "unspoken longing",
        time: document.getElementById('time').value || "the witching hour",
        det: document.getElementById('det').value || "the smell of dust and rain"
    };

    setLoading(true);

    // Simulate AI Latency
    setTimeout(async () => {
        let memory;
        
        if (state.apiKey) {
            memory = await fetchFromOpenAI(inputs);
        } else {
            memory = generateFallbackMemory(inputs);
        }

        displayMemory(memory);
        setLoading(false);
    }, 2500);
}

function setLoading(isLoading) {
    state.isGenerating = isLoading;
    dom.genBtn.disabled = isLoading;
    if(isLoading) {
        dom.btnText.innerText = "Synchronizing Neural Core...";
        dom.btnLoader.classList.remove('hidden');
    } else {
        dom.btnText.innerText = "Manifest Memory";
        dom.btnLoader.classList.add('hidden');
    }
}

// --- FALLBACK GENERATOR (The "Non-Negotiable" Logic) ---

function generateFallbackMemory(i) {
    const intros = [
        `I found myself standing in ${i.loc}, where the air felt thicker than it should.`,
        `The first thing I noticed about ${i.loc} was how the light seemed to bend around ${i.ppl}.`,
        `It’s strange how clearly I remember ${i.loc}, even though I’ve never set foot there.`
    ];

    const middles = [
        `There was this overwhelming sense of ${i.emo}. It washed over us like a slow tide. We didn't speak, but the way the ${i.time} stretched our shadows felt like a conversation.`,
        `Everything felt fragile, as if ${i.emo} was the only thing holding the world together. ${i.ppl} looked at me, and for a second, the ${i.time} stopped moving entirely.`,
        `The ${i.time} always feels different in memories like this. It felt heavy with ${i.emo}, a weight that wasn't unpleasant, just... present.`
    ];

    const closings = [
        `I could still trace the ${i.det} in the back of my throat. It is a sensory anchor to a life I missed by a fraction of a second.`,
        `Even now, the ghost of ${i.det} lingers. It’s a haunting reminder that some of our most real moments are the ones that never happened.`,
        `The world blurred, but the ${i.det} remained sharp. A synthetic pixel in an organic soul.`
    ];

    const narration = `${intros[Math.floor(Math.random()*intros.length)]} ${middles[Math.floor(Math.random()*middles.length)]} ${closings[Math.floor(Math.random()*closings.length)]}`;

    return {
        title: `The ${i.emo} of ${i.loc}`,
        narration: narration,
        sound: `Low-fi static blended with ${i.time} ambient field recordings.`,
        visual: `High grain 35mm film, overexposed around ${i.ppl}, saturated with neon hues.`
    };
}

// --- DISPLAY LOGIC ---

function displayMemory(memory) {
    dom.inputCont.classList.add('hidden');
    dom.outputCont.classList.remove('hidden');
    dom.outputCont.classList.add('fade-in');

    dom.title.innerText = memory.title;
    dom.sound.innerText = memory.sound;
    dom.visual.innerText = memory.visual;
    
    // Typewriter Effect
    let index = 0;
    dom.narration.innerHTML = "";
    function type() {
        if (index < memory.narration.length) {
            dom.narration.innerHTML += memory.narration.charAt(index);
            index++;
            setTimeout(type, 15);
        }
    }
    type();
}

// OpenAI Placeholder (Can be implemented if state.apiKey is provided)
async function fetchFromOpenAI(inputs) {
    // Standard implementation would go here
    return generateFallbackMemory(inputs); 
}