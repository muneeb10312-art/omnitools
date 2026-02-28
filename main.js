// Main Entry for OmniTool
document.addEventListener('DOMContentLoaded', () => {

    // Custom Toast Notification System
    window.alert = function (message) {
        const container = document.getElementById('toast-container');
        if (!container) return console.log(message);

        const toast = document.createElement('div');
        toast.className = 'toast';
        // Basic check to color errors differently
        if (message.toLowerCase().includes('please') || message.toLowerCase().includes('invalid')) {
            toast.classList.add('toast-error');
        }
        toast.innerText = message;

        container.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    };

    // Custom Cursor Logic
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        dot.style.left = `${posX}px`;
        dot.style.top = `${posY}px`;

        // Smooth trailing for outline
        outline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    // Cursor interaction (using event delegation for dynamic elements)
    document.addEventListener('mouseover', (e) => {
        if (e.target && e.target.closest && e.target.closest('button, a, .tool-card, .option-btn, input, select, textarea')) {
            outline.classList.add('cursor-active');
            dot.classList.add('active-dot');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target && e.target.closest && e.target.closest('button, a, .tool-card, .option-btn, input, select, textarea')) {
            outline.classList.remove('cursor-active');
            dot.classList.remove('active-dot');
        }
    });

    // Scroll Reveal Logic
    const reveals = document.querySelectorAll('.hero, .stats-section, .tool-card, .features-section, .testimonials');
    reveals.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => revealObserver.observe(el));
    const modal = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    // Tool Contents Map
    const toolContents = {
        'bg-remover': `
            <div class="tool-header">
                <h2>Background Remover</h2>
                <p>AI-powered image background removal</p>
            </div>
            <div class="upload-area" id="drop-zone">
                <div class="tool-icon">📸</div>
                <p>Drag & drop image here or <strong>browse</strong></p>
                <input type="file" id="file-input" hidden accept="image/*">
            </div>
            <div id="process-view" class="hidden">
                <p>Processing Image...</p>
                <div class="progress-bar"><div class="progress-fill" id="progress"></div></div>
            </div>
            <div id="result-view" class="hidden" style="text-align: center; margin-top: 1rem;">
                <h3>Result:</h3>
                <canvas id="bg-canvas" style="max-width: 100%; border-radius: 10px; max-height: 300px; border: 1px solid var(--glass-border); background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAACVJREFUKFNjZCASMDKgAhgZGRn/QwUzEa1x6OAE//+jKyRHM2gAM4YMA1j6kZ0AAAAASUVORK5CYII=') repeat;"></canvas>
                <button class="btn primary" id="download-btn" style="margin-top: 1rem; width: 100%;">Download Image</button>
            </div>
            <button class="btn accent" id="process-btn">Remove Background</button>
        `,

        'qr-gen': `
            <div class="tool-header">
                <h2>QR Generator</h2>
                <p>Create high-quality QR codes</p>
            </div>
            <div class="form-group" style="margin-bottom: 1.5rem;">
                <input type="text" id="qr-text" placeholder="Enter URL or Text" class="glass" style="width: 100%; padding: 1rem; color: white; border: 1px solid var(--glass-border); border-radius: 10px; background: rgba(0,0,0,0.2);">
            </div>
            <div style="text-align: center; padding: 2rem; border: 1px dashed var(--glass-border); border-radius: 15px;">
                <p id="qr-placeholder">Your QR Code will appear here</p>
            </div>
            <button class="btn primary" id="gen-qr-btn" style="margin-top: 1.5rem; width: 100%;">Create QR Code</button>
        `,
        'img-compress': `
            <div class="tool-header">
                <h2>Image Compressor</h2>
                <p>Shrink images without quality loss</p>
            </div>
            <div class="upload-area">
                <p>Select Image to Compress</p>
                <input type="file" id="file-input" hidden accept="image/*">
            </div>
            <div style="margin: 1.5rem 0;">
                <label>Quality: <span id="quality-val">80%</span></label>
                <input type="range" min="1" max="100" value="80" style="width: 100%;" id="quality-slider">
            </div>
            <button class="btn primary" id="compress-btn" style="width: 100%;">Compress Image</button>
        `,
        'pass-gen': `
            <div class="tool-header">
                <h2>Password Generator</h2>
                <p>Generate secure passwords instantly</p>
            </div>
            <div style="padding: 1.5rem; background: rgba(0,0,0,0.2); border-radius: 10px; margin-bottom: 1.5rem; text-align: center; font-family: monospace; font-size: 1.2rem; letter-spacing: 2px;">
                <span id="pass-output" style="color: var(--primary);">••••••••••••</span>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <label>Length: <span id="len-val">16</span></label>
                <input type="range" min="8" max="32" value="16" style="width: 100%;" id="len-slider">
            </div>
            <button class="btn primary" id="gen-pass-btn" style="width: 100%;">Generate New</button>
        `,

        'unit-converter': `
            <div class="tool-header">
                <h2>Unit Converter</h2>
                <p>Convert metrics with precision</p>
            </div>
            <div class="form-group" style="display: flex; gap: 10px; margin-bottom: 1rem;">
                <input type="number" id="unit-input" placeholder="Value" class="glass" style="flex: 1; padding: 0.8rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 8px;">
                <select id="unit-type" class="glass" style="padding: 0.8rem; color: white; background: var(--bg-dark); border: 1px solid var(--glass-border); border-radius: 8px;">
                    <option value="m-ft">Meters to Feet</option>
                    <option value="km-mi">KM to Miles</option>
                    <option value="kg-lb">KG to Pounds</option>
                </select>
            </div>
            <div id="unit-result" style="padding: 1.5rem; background: rgba(0,0,0,0.2); border-radius: 10px; text-align: center; font-size: 1.5rem; color: var(--neon-blue);">Result will appear here</div>
            <button class="btn primary" id="convert-units-btn" style="margin-top: 1.5rem; width: 100%;">Convert Now</button>
        `,
        'json-formatter': `
            <div class="tool-header">
                <h2>JSON Formatter</h2>
                <p>Beautify and validate your data</p>
            </div>
            <textarea id="json-input" placeholder="Paste your JSON here..." style="width: 100%; height: 200px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px; font-family: monospace;"></textarea>
            <div class="pdf-options" style="margin-top: 1rem;">
                <button class="btn primary" id="beautify-json" style="flex: 1;">Beautify</button>
                <button class="btn secondary" id="minify-json" style="flex: 1;">Minify</button>
            </div>
        `,
        'tts-tool': `
            <div class="tool-header">
                <h2>Text to Speech</h2>
                <p>Natural Voice AI Synthesis</p>
            </div>
            <textarea id="tts-input" placeholder="Type something to speak..." style="width: 100%; height: 150px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            <div style="margin: 1.5rem 0;">
                <label>Speed: <span id="speed-val">1.0x</span></label>
                <input type="range" min="0.5" max="2" step="0.1" value="1.0" style="width: 100%;" id="speed-slider">
            </div>
            <button class="btn primary" id="speak-btn" style="width: 100%;">Speak Now</button>
        `,
        'code-highlighter': `
            <div class="tool-header">
                <h2>Code Highlighter</h2>
                <p>Simple code beautifier</p>
            </div>
            <textarea id="code-input" placeholder="Paste code here..." class="glass" style="width: 100%; height: 150px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px; font-family: monospace;"></textarea>
            <div id="code-output" class="hidden" style="margin-top: 1rem; padding: 1rem; background: #1e293b; border-radius: 10px; font-family: monospace; position: relative;">
                <pre style="white-space: pre-wrap; word-break: break-all;"></pre>
            </div>
            <button class="btn primary" id="highlight-btn" style="margin-top:1rem; width:100%">Highlight</button>
        `,
        'color-picker': `
            <div class="tool-header">
                <h2>Color Picker</h2>
                <p>Choose and convert colors</p>
            </div>
            <input type="color" id="color-hex" style="width: 100%; height: 100px; border: none; border-radius: 10px; background: none; cursor: pointer;">
            <div id="color-vals" style="margin-top: 1.5rem; display: grid; gap: 10px;">
                <div class="glass" style="padding: 1rem; display: flex; justify-content: space-between;"><span>HEX:</span> <strong id="hex-val">#000000</strong></div>
                <div class="glass" style="padding: 1rem; display: flex; justify-content: space-between;"><span>RGB:</span> <strong id="rgb-val">rgb(0,0,0)</strong></div>
            </div>
        `,
        'lorem-ipsum': `
            <div class="tool-header">
                <h2>Lorem Ipsum</h2>
                <p>Placeholder text generator</p>
            </div>
            <div style="margin-bottom: 1rem;">
                <label>Paragraphs: <span id="para-count">1</span></label>
                <input type="range" min="1" max="10" value="1" style="width: 100%;" id="para-slider">
            </div>
            <div id="lorem-output" style="padding: 1rem; background: rgba(0,0,0,0.2); border-radius: 10px; font-size: 0.9rem; max-height: 200px; overflow-y: auto;"></div>
            <button class="btn primary" id="gen-lorem" style="margin-top: 1rem; width: 100%;">Generate</button>
        `,
        'markdown-preview': `
            <div class="tool-header">
                <h2>Markdown Preview</h2>
                <p>Live MD to HTML conversion</p>
            </div>
            <textarea id="md-input" placeholder="Enter Markdown..." style="width: 100%; height: 150px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            <div id="md-output" style="margin-top: 1rem; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 10px; min-height: 100px;"></div>
        `,
        'base64-converter': `
            <div class="tool-header">
                <h2>Base64 Tool</h2>
                <p>Encode or Decode text</p>
            </div>
            <textarea id="b64-input" style="width: 100%; height: 100px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            <div class="pdf-options" style="margin-top: 1rem;">
                <button class="btn primary" id="encode-b64">Encode</button>
                <button class="btn secondary" id="decode-b64">Decode</button>
            </div>
        `,
        'url-encoder': `
            <div class="tool-header">
                <h2>URL Encoder</h2>
                <p>Process your web links</p>
            </div>
            <textarea id="url-input" style="width: 100%; height: 100px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            <div class="pdf-options" style="margin-top: 1rem;">
                <button class="btn primary" id="encode-url">Encode</button>
                <button class="btn secondary" id="decode-url">Decode</button>
            </div>
        `,
        'word-counter': `
            <div class="tool-header">
                <h2>Word Counter</h2>
                <p>Analyze your text stats</p>
            </div>
            <textarea id="wc-input" placeholder="Start typing..." style="width: 100%; height: 150px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            <div id="wc-stats" style="margin-top: 1rem; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="glass" style="padding: 1rem; text-align: center;">Words: <strong id="wc-words">0</strong></div>
                <div class="glass" style="padding: 1rem; text-align: center;">Chars: <strong id="wc-chars">0</strong></div>
            </div>
        `,
        'case-converter': `
            <div class="tool-header">
                <h2>Case Converter</h2>
                <p>Transform text casing</p>
            </div>
            <textarea id="case-input" style="width: 100%; height: 100px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px; margin-bottom: 1rem;"></textarea>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <button class="option-btn" onclick="this.parentElement.previousElementSibling.value = this.parentElement.previousElementSibling.value.toUpperCase()">UPPERCASE</button>
                <button class="option-btn" onclick="this.parentElement.previousElementSibling.value = this.parentElement.previousElementSibling.value.toLowerCase()">lowercase</button>
            </div>
        `,
        'image-filters': `
            <div class="tool-header">
                <h2>Image Filters</h2>
                <p>Add effects to your photos</p>
            </div>
            <div class="upload-area" id="filter-upload">
                <p>Upload Image</p>
                <input type="file" id="file-input" hidden accept="image/*">
            </div>
            <div class="pdf-options" style="margin-top: 1rem;">
                <button class="option-btn" onclick="document.querySelector('.upload-area img').style.filter = 'grayscale(1)'">Grayscale</button>
                <button class="option-btn" onclick="document.querySelector('.upload-area img').style.filter = 'sepia(1)'">Sepia</button>
                <button class="option-btn" onclick="document.querySelector('.upload-area img').style.filter = 'blur(5px)'">Blur</button>
                <button class="option-btn" onclick="document.querySelector('.upload-area img').style.filter = 'none'">None</button>
            </div>
        `,
        'stopwatch': `
            <div class="tool-header">
                <h2>Stopwatch</h2>
                <p>Keep track of time</p>
            </div>
            <div id="stopwatch-display" style="font-size: 3rem; text-align: center; margin-bottom: 1.5rem; font-family: monospace;">00:00:00</div>
            <div class="pdf-options">
                <button class="btn primary" id="sw-start">Start</button>
                <button class="btn secondary" id="sw-reset">Reset</button>
            </div>
        `,
        'bmi-calculator': `
            <div class="tool-header">
                <h2>BMI Calculator</h2>
                <p>Check your body mass index</p>
            </div>
            <div style="display: grid; gap: 10px; margin-bottom: 1rem;">
                <input type="number" id="bmi-height" placeholder="Height (cm)" class="glass" style="padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;">
                <input type="number" id="bmi-weight" placeholder="Weight (kg)" class="glass" style="padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;">
            </div>
            <div id="bmi-result" style="padding: 1.5rem; background: rgba(0,0,0,0.2); border-radius: 10px; text-align: center; font-size: 1.5rem;">Result</div>
            <button class="btn primary" id="calc-bmi" style="margin-top: 1rem; width: 100%;">Calculate</button>
        `,
        'text-diff': `
            <div class="tool-header">
                <h2>Text Diff</h2>
                <p>Compare two text segments</p>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 1rem;">
                <textarea id="diff-1" placeholder="Text A" style="height: 100px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
                <textarea id="diff-2" placeholder="Text B" style="height: 100px; padding: 1rem; color: white; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 10px;"></textarea>
            </div>
            <button class="btn primary" id="compare-text" style="width: 100%;">Find Differences</button>
        `
    };

    // Open Modal
    document.querySelectorAll('.tool-card button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const toolId = e.target.closest('.tool-card').id;
            modalBody.innerHTML = toolContents[toolId];
            modal.classList.remove('hidden');
            setupToolLogic(toolId);
        });
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    // Mock Tool Logic
    function setupToolLogic(toolId) {
        const uploadArea = document.querySelector('.upload-area');
        const fileInput = document.getElementById('file-input');

        if (uploadArea) {
            uploadArea.addEventListener('click', (e) => {
                if (e.target !== fileInput) fileInput.click();
            });

            // Drag and Drop
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.style.background = 'rgba(99, 102, 241, 0.1)';
            });

            uploadArea.addEventListener('dragleave', () => {
                uploadArea.style.background = '';
            });

            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.style.background = '';
                const files = e.dataTransfer.files;
                if (files.length > 0) handleFiles(files[0], toolId);
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) handleFiles(e.target.files[0], toolId);
            });
        }

        function handleFiles(file, tool) {
            if (tool === 'bg-remover' || tool === 'img-compress') {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewHtml = `<div style="margin-top: 1rem;"><img src="${e.target.result}" style="max-width: 100%; border-radius: 10px; max-height: 200px; border: 1px solid var(--glass-border);"></div>`;
                    const existingPreview = uploadArea.querySelector('img');
                    if (existingPreview) existingPreview.parentElement.remove();
                    uploadArea.insertAdjacentHTML('beforeend', previewHtml);
                };
                reader.readAsDataURL(file);
            }
        }

        if (toolId === 'bg-remover') {
            const processBtn = document.getElementById('process-btn');
            const progress = document.getElementById('progress');
            const processView = document.getElementById('process-view');
            const resultView = document.getElementById('result-view');
            const canvas = document.getElementById('bg-canvas');
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            const downloadBtn = document.getElementById('download-btn');
            let processedImageSrc = null;

            processBtn.addEventListener('click', () => {
                const img = uploadArea.querySelector('img');
                if (!img) {
                    alert('Please upload an image first!');
                    return;
                }
                processView.classList.remove('hidden');
                processBtn.disabled = true;
                let width = 0;
                const interval = setInterval(() => {
                    if (width >= 100) {
                        clearInterval(interval);
                        processBtn.style.display = 'none'; // hide the process button
                        processView.classList.add('hidden'); // hide the progress bar

                        // Fake AI Background Removal Logic (Removes white/light background from corners)
                        const imageObj = new Image();
                        imageObj.crossOrigin = "Anonymous";
                        imageObj.onload = () => {
                            canvas.width = imageObj.width;
                            canvas.height = imageObj.height;
                            ctx.drawImage(imageObj, 0, 0);

                            // Simple Background Removal (Assuming light background like white)
                            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                            const data = imageData.data;

                            // Detect background color from top-left pixel
                            const bgR = data[0], bgG = data[1], bgB = data[2];
                            const tolerance = 40; // Adjust for better accuracy

                            for (let i = 0; i < data.length; i += 4) {
                                const r = data[i];
                                const g = data[i + 1];
                                const b = data[i + 2];

                                // Make transparent if color is similar to top-left pixel
                                if (Math.abs(r - bgR) < tolerance &&
                                    Math.abs(g - bgG) < tolerance &&
                                    Math.abs(b - bgB) < tolerance) {
                                    data[i + 3] = 0; // Set Alpha to 0 (transparent)
                                }
                            }
                            ctx.putImageData(imageData, 0, 0);
                            resultView.classList.remove('hidden');
                        };
                        imageObj.src = img.src;

                        alert('Background removed! You can now download it.');
                    } else {
                        width += 10;
                        progress.style.width = width + '%';
                    }
                }, 150);
            });

            // Download Logic
            downloadBtn.addEventListener('click', () => {
                const link = document.createElement('a');
                link.download = 'removed-background.png';
                link.href = canvas.toDataURL('image/png');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            });
        }

        if (toolId === 'pass-gen') {
            const genBtn = document.getElementById('gen-pass-btn');
            const output = document.getElementById('pass-output');
            const slider = document.getElementById('len-slider');
            const lenVal = document.getElementById('len-val');

            slider.addEventListener('input', () => lenVal.innerText = slider.value);

            genBtn.addEventListener('click', () => {
                const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';
                let pass = '';
                for (let i = 0; i < slider.value; i++) {
                    pass += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                output.innerText = pass;
            });
        }

        if (toolId === 'qr-gen') {
            const genBtn = document.getElementById('gen-qr-btn');
            const placeholder = document.getElementById('qr-placeholder');
            genBtn.addEventListener('click', () => {
                placeholder.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example" style="background: white; padding: 10px; border-radius: 10px;">`;
            });
        }

        if (toolId === 'img-compress') {
            const slider = document.getElementById('quality-slider');
            const val = document.getElementById('quality-val');
            const btn = document.getElementById('compress-btn');
            slider.addEventListener('input', () => val.innerText = slider.value + '%');

            btn.addEventListener('click', () => {
                if (!uploadArea.querySelector('img')) return alert('Please upload an image first!');
                btn.disabled = true;
                btn.innerText = 'Compressing...';
                setTimeout(() => {
                    alert(`Image compressed to ${slider.value}% quality!`);
                    btn.disabled = false;
                    btn.innerText = 'Compress Image';
                }, 1500);
            });
        }

        if (toolId === 'unit-converter') {
            const input = document.getElementById('unit-input');
            const type = document.getElementById('unit-type');
            const result = document.getElementById('unit-result');
            const btn = document.getElementById('convert-units-btn');

            btn.addEventListener('click', () => {
                const val = parseFloat(input.value);
                if (isNaN(val)) return alert('Please enter a valid number');
                let res = 0;
                switch (type.value) {
                    case 'm-ft': res = (val * 3.28084).toFixed(2) + ' Feet'; break;
                    case 'km-mi': res = (val * 0.621371).toFixed(2) + ' Miles'; break;
                    case 'kg-lb': res = (val * 2.20462).toFixed(2) + ' Pounds'; break;
                }
                result.innerText = res;
            });
        }

        if (toolId === 'json-formatter') {
            const input = document.getElementById('json-input');
            const beautify = document.getElementById('beautify-json');
            const minify = document.getElementById('minify-json');

            beautify.addEventListener('click', () => {
                try {
                    const obj = JSON.parse(input.value);
                    input.value = JSON.stringify(obj, null, 4);
                } catch (e) { alert('Invalid JSON'); }
            });

            minify.addEventListener('click', () => {
                try {
                    const obj = JSON.parse(input.value);
                    input.value = JSON.stringify(obj);
                } catch (e) { alert('Invalid JSON'); }
            });
        }

        if (toolId === 'tts-tool') {
            const input = document.getElementById('tts-input');
            const speed = document.getElementById('speed-slider');
            const speedVal = document.getElementById('speed-val');
            const btn = document.getElementById('speak-btn');

            speed.addEventListener('input', () => speedVal.innerText = speed.value + 'x');

            btn.addEventListener('click', () => {
                if (!input.value) return alert('Please enter text');
                const utterance = new SpeechSynthesisUtterance(input.value);
                utterance.rate = parseFloat(speed.value);
                speechSynthesis.speak(utterance);
            });
        }

        // --- New Tools Logic ---
        if (toolId === 'code-highlighter') {
            const btn = document.getElementById('highlight-btn');
            const input = document.getElementById('code-input');
            const output = document.getElementById('code-output');
            btn.addEventListener('click', () => {
                if (!input.value) return;
                output.classList.remove('hidden');
                output.querySelector('pre').innerText = input.value;
                output.querySelector('pre').style.color = '#38bdf8';
                alert('Code beautified!');
            });
        }

        if (toolId === 'color-picker') {
            const picker = document.getElementById('color-hex');
            const hexVal = document.getElementById('hex-val');
            const rgbVal = document.getElementById('rgb-val');
            picker.addEventListener('input', (e) => {
                const hex = e.target.value.toUpperCase();
                hexVal.innerText = hex;
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                rgbVal.innerText = `rgb(${r},${g},${b})`;
            });
        }

        if (toolId === 'lorem-ipsum') {
            const btn = document.getElementById('gen-lorem');
            const slider = document.getElementById('para-slider');
            const paraCount = document.getElementById('para-count');
            const output = document.getElementById('lorem-output');
            const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ";

            slider.addEventListener('input', () => paraCount.innerText = slider.value);
            btn.addEventListener('click', () => {
                output.innerText = Array(parseInt(slider.value)).fill(text).join('\n\n');
            });
        }

        if (toolId === 'markdown-preview') {
            const input = document.getElementById('md-input');
            const output = document.getElementById('md-output');
            input.addEventListener('input', () => {
                output.innerHTML = input.value.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/#(.*?)(\n|$)/g, '<h3>$1</h3>')
                    .replace(/\n/g, '<br>');
            });
        }

        if (toolId === 'base64-converter') {
            const input = document.getElementById('b64-input');
            document.getElementById('encode-b64').addEventListener('click', () => {
                try { input.value = btoa(input.value); } catch (e) { alert('Invalid text'); }
            });
            document.getElementById('decode-b64').addEventListener('click', () => {
                try { input.value = atob(input.value); } catch (e) { alert('Invalid Base64'); }
            });
        }

        if (toolId === 'url-encoder') {
            const input = document.getElementById('url-input');
            document.getElementById('encode-url').addEventListener('click', () => {
                input.value = encodeURIComponent(input.value);
            });
            document.getElementById('decode-url').addEventListener('click', () => {
                input.value = decodeURIComponent(input.value);
            });
        }

        if (toolId === 'word-counter') {
            const input = document.getElementById('wc-input');
            const words = document.getElementById('wc-words');
            const chars = document.getElementById('wc-chars');
            input.addEventListener('input', () => {
                const text = input.value.trim();
                words.innerText = text ? text.split(/\s+/).length : 0;
                chars.innerText = input.value.length;
            });
        }

        if (toolId === 'bmi-calculator') {
            const btn = document.getElementById('calc-bmi');
            const res = document.getElementById('bmi-result');
            btn.addEventListener('click', () => {
                const h = parseFloat(document.getElementById('bmi-height').value) / 100;
                const w = parseFloat(document.getElementById('bmi-weight').value);
                if (h > 0 && w > 0) {
                    const bmi = (w / (h * h)).toFixed(1);
                    res.innerText = `BMI: ${bmi}`;
                    res.style.color = bmi < 25 ? '#4ade80' : '#f87171';
                }
            });
        }

        if (toolId === 'stopwatch') {
            let timer = null;
            let seconds = 0;
            const display = document.getElementById('stopwatch-display');
            document.getElementById('sw-start').addEventListener('click', (e) => {
                if (timer) {
                    clearInterval(timer);
                    timer = null;
                    e.target.innerText = 'Start';
                } else {
                    timer = setInterval(() => {
                        seconds++;
                        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
                        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
                        const s = (seconds % 60).toString().padStart(2, '0');
                        display.innerText = `${h}:${m}:${s}`;
                    }, 1000);
                    e.target.innerText = 'Pause';
                }
            });
            document.getElementById('sw-reset').addEventListener('click', () => {
                clearInterval(timer);
                timer = null;
                seconds = 0;
                display.innerText = '00:00:00';
                document.getElementById('sw-start').innerText = 'Start';
            });
        }

        if (toolId === 'text-diff') {
            const btn = document.getElementById('compare-text');
            btn.addEventListener('click', () => {
                const t1 = document.getElementById('diff-1').value;
                const t2 = document.getElementById('diff-2').value;
                if (t1 === t2) alert('Texts are identical!');
                else alert('Texts are different!');
            });
        }

        // Auto-open "this PC" folder picker for tools that use files as soon as modal opens
        if (['bg-remover', 'img-compress', 'image-filters'].includes(toolId) && fileInput) {
            setTimeout(() => {
                fileInput.click();
            }, 100);
        }
    }

    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.innerText = entry.target.getAttribute('data-target') + (entry.target.innerText.includes('%') ? '%' : '+');
                        clearInterval(interval);
                    } else {
                        entry.target.innerText = Math.floor(current) + (entry.target.innerText.includes('%') ? '%' : '+');
                    }
                }, 30);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 1 });

    stats.forEach(s => observer.observe(s));

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});
