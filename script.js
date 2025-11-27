// Matrix Rain Background
class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@%&*";
        this.drops = [];
        this.fontSize = 14;
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        const columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = [];
        
        for (let i = 0; i < columns; i++) {
            this.drops[i] = Math.floor(Math.random() * -100);
        }
    }
    
    draw() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#0f0';
        this.ctx.font = `${this.fontSize}px monospace`;
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.chars.charAt(Math.floor(Math.random() * this.chars.length));
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            this.ctx.fillText(text, x, y);
            
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
    }
}

// Hacker Terminal Application
class HackerTerminal {
    constructor() {
        this.terminal = document.getElementById('terminal-output');
        this.commandInput = document.getElementById('command-input');
        this.hackingStatus = document.getElementById('hacking-status');
        this.attackProgress = document.getElementById('attack-progress');
        this.progressValue = document.querySelector('.progress-value');
        this.timestamp = document.getElementById('timestamp');
        this.currentTarget = null;
        this.currentUsername = null;
        this.isHacking = false;
        this.waitingForUsername = false;
        
        // Cursor elements
        this.cursor = null;
        this.inputWrapper = null;
        
        // Cheat Sheet - Hidden Commands
        this.cheatSheet = {
            // Social Media Hacking
            'facebook': { type: 'social', name: 'Facebook' },
            'instagram': { type: 'social', name: 'Instagram' },
            'twitter': { type: 'social', name: 'Twitter' },
            'linkedin': { type: 'social', name: 'LinkedIn' },
            'tiktok': { type: 'social', name: 'TikTok' },
            'whatsapp': { type: 'social', name: 'WhatsApp' },
            'telegram': { type: 'social', name: 'Telegram' },
            'gmail': { type: 'social', name: 'Gmail' },
            'youtube': { type: 'social', name: 'YouTube' },
            'snapchat': { type: 'social', name: 'Snapchat' },
            
            // WiFi Hacking
            'wifi': { type: 'wifi', name: 'WiFi Network' },
            'available_wifi': { type: 'wifi_scan', name: 'Available WiFi Networks' },
            'hotspot': { type: 'wifi', name: 'Hotspot' },
            
            // Hacking Tools
            'port_scan': { type: 'tool', name: 'Port Scanner' },
            'brute_force': { type: 'tool', name: 'Brute Force Attack' },
            'firewall_bypass': { type: 'tool', name: 'Firewall Bypass' },
            'data_decrypt': { type: 'tool', name: 'Data Decryption' },
            'sql_injection': { type: 'tool', name: 'SQL Injection' },
            'phishing': { type: 'tool', name: 'Phishing Attack' },
            'ddos': { type: 'tool', name: 'DDoS Attack' },
            'keylogger': { type: 'tool', name: 'Keylogger' },
            'virus': { type: 'tool', name: 'Virus Deployment' },
            'ransomware': { type: 'tool', name: 'Ransomware Attack' },
            
            // System Commands
            'clear': { type: 'system', name: 'Clear Terminal' },
            'help': { type: 'system', name: 'Show Help' },
            'cheatsheet': { type: 'system', name: 'Show Cheat Sheet' },
            'status': { type: 'system', name: 'System Status' }
        };
        
        this.init();
    }
    
    init() {
        console.log('Initializing Hacker Terminal...');
        
        // Initialize matrix rain
        const canvas = document.getElementById('matrix');
        if (canvas) {
            this.matrix = new MatrixRain(canvas);
            this.startMatrixAnimation();
        }
        
        this.setupEventListeners();
        this.commandInput.focus();
        this.updateTimestamp();
        setInterval(() => this.updateTimestamp(), 1000);
        
        console.log('Hacker Terminal initialized successfully');
    }
    
    startMatrixAnimation() {
        const animate = () => {
            this.matrix.draw();
            requestAnimationFrame(animate);
        };
        animate();
    }
    
    setupEventListeners() {
        // Command input
        this.commandInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const command = this.commandInput.value.trim();
                this.commandInput.value = '';
                
                if (this.waitingForUsername) {
                    this.handleUsernameInput(command);
                } else {
                    this.processCommand(command);
                }
            }
        });
        
        // Input events for cursor positioning
        this.commandInput.addEventListener('input', () => {
            this.updateCursorPosition();
        });
        
        this.commandInput.addEventListener('keydown', (e) => {
            // Update cursor position after key press
            setTimeout(() => {
                this.updateCursorPosition();
            }, 0);
        });
        
        this.commandInput.addEventListener('click', () => {
            this.updateCursorPosition();
        });
        
        this.commandInput.addEventListener('focus', () => {
            this.updateCursorPosition();
        });
        
        // Quick command buttons
        document.querySelectorAll('.cmd-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const cmd = e.target.getAttribute('data-cmd');
                this.processCommand(cmd);
            });
        });
        
        // Keep input focused
        document.addEventListener('click', () => {
            this.commandInput.focus();
        });
        
        // Initialize cursor elements
        setTimeout(() => {
            this.cursor = document.querySelector('.terminal-cursor');
            this.inputWrapper = document.querySelector('.input-wrapper');
            this.updateCursorPosition();
        }, 100);
    }
    
    updateCursorPosition() {
        if (!this.cursor || !this.inputWrapper) return;
        
        const input = this.commandInput;
        const text = input.value.substring(0, input.selectionStart);
        
        // Create a temporary span to measure text width
        const tempSpan = document.createElement('span');
        tempSpan.style.visibility = 'hidden';
        tempSpan.style.position = 'absolute';
        tempSpan.style.whiteSpace = 'pre';
        tempSpan.style.font = window.getComputedStyle(input).font;
        tempSpan.style.fontFamily = window.getComputedStyle(input).fontFamily;
        tempSpan.style.fontSize = window.getComputedStyle(input).fontSize;
        tempSpan.style.fontWeight = window.getComputedStyle(input).fontWeight;
        tempSpan.textContent = text;
        
        document.body.appendChild(tempSpan);
        const textWidth = tempSpan.offsetWidth;
        document.body.removeChild(tempSpan);
        
        // Position the cursor
        this.cursor.style.left = textWidth + 'px';
    }
    
    addTerminalLine(text) {
        const line = document.createElement('div');
        line.className = 'output-line';
        line.textContent = text;
        this.terminal.appendChild(line);
        this.terminal.scrollTop = this.terminal.scrollHeight;
    }
    
    updateHackingStatus(status) {
        this.hackingStatus.textContent = status;
    }
    
    updateAttackProgress(percent) {
        this.attackProgress.style.width = percent + '%';
        this.progressValue.textContent = percent + '%';
    }
    
    updateTimestamp() {
        const now = new Date();
        this.timestamp.textContent = `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}]`;
    }
    
    processCommand(command) {
        if (!command) return;
        
        // Show the command that was entered
        this.addTerminalLine(`root@hackermode:~# ${command}`);
        
        const cmd = command.toLowerCase().replace(/\s+/g, '_');
        
        if (this.cheatSheet[cmd]) {
            this.executeCheatCommand(cmd);
        } else {
            this.addTerminalLine(`Command not found: ${command}`);
            this.addTerminalLine(`Type 'help' for available commands or 'cheatsheet' for secret commands.`);
        }
    }
    
    executeCheatCommand(cmd) {
        const cheat = this.cheatSheet[cmd];
        
        switch(cheat.type) {
            case 'social':
                this.startSocialMediaHack(cheat.name, cmd);
                break;
            case 'wifi':
                this.startWifiHack(cheat.name);
                break;
            case 'wifi_scan':
                this.scanWifiNetworks();
                break;
            case 'tool':
                this.useHackingTool(cheat.name, cmd);
                break;
            case 'system':
                this.executeSystemCommand(cmd);
                break;
        }
    }
    
    startSocialMediaHack(platform, platformKey) {
        if (this.isHacking) {
            this.addTerminalLine('Another hacking operation in progress...');
            return;
        }
        
        this.addTerminalLine(`Target selected: ${platform}`);
        this.addTerminalLine(`Enter target username:`);
        this.updateHackingStatus(`AWAITING USERNAME INPUT - ${platform}`);
        
        // Store platform for later use
        this.currentPlatform = platform;
        this.currentPlatformKey = platformKey;
        this.waitingForUsername = true;
    }
    
    async handleUsernameInput(username) {
        if (!username) {
            this.addTerminalLine('Please enter a valid username.');
            return;
        }
        
        this.waitingForUsername = false;
        this.isHacking = true;
        this.currentUsername = username;
        
        this.addTerminalLine(`Target username: ${username}`);
        this.addTerminalLine(`Initiating ${this.currentPlatform} hack sequence...`);
        this.updateHackingStatus(`HACKING ${this.currentPlatform.toUpperCase()} - USER: ${username}`);
        
        await this.delay(1000);
        
        // Update progress bar during hacking
        this.updateAttackProgress(0);
        
        // Simulate hacking process
        const steps = [
            {text: `[1/6] Bypassing ${this.currentPlatform} security protocols...`, progress: 15},
            {text: `[2/6] Accessing user database...`, progress: 30},
            {text: `[3/6] Brute-forcing encryption keys...`, progress: 45},
            {text: `[4/6] Extracting user credentials...`, progress: 60},
            {text: `[5/6] Decrypting password hash...`, progress: 75},
            {text: `[6/6] Finalizing data extraction...`, progress: 90}
        ];
        
        for (let step of steps) {
            this.addTerminalLine(step.text);
            this.updateAttackProgress(step.progress);
            await this.delay(1500);
        }
        
        // Generate fake password
        const password = this.generateFakePassword();
        
        await this.delay(1000);
        this.updateAttackProgress(100);
        
        this.addTerminalLine('');
        this.addTerminalLine('=== HACKING COMPLETE ===');
        this.addTerminalLine(`Platform: ${this.currentPlatform}`);
        this.addTerminalLine(`Username: ${this.currentUsername}`);
        this.addTerminalLine(`Password: ${password}`);
        this.addTerminalLine(`Email: ${this.currentUsername.toLowerCase()}@gmail.com`);
        this.addTerminalLine(`Last Login: ${new Date().toLocaleString()}`);
        this.addTerminalLine('========================');
        this.addTerminalLine('');
        
        this.updateHackingStatus('HACKING COMPLETE - DATA EXTRACTED');
        
        this.isHacking = false;
        this.currentPlatform = null;
        this.currentUsername = null;
        
        // Reset progress after completion
        setTimeout(() => {
            this.updateAttackProgress(0);
            this.updateHackingStatus('READY FOR COMMANDS');
        }, 3000);
    }
    
    async startWifiHack(networkName) {
        if (this.isHacking) {
            this.addTerminalLine('Another hacking operation in progress...');
            return;
        }
        
        this.isHacking = true;
        this.addTerminalLine(`Target: ${networkName}`);
        this.addTerminalLine('Initiating WiFi penetration...');
        this.updateHackingStatus(`WIFI PENETRATION - ${networkName}`);
        
        await this.delay(1000);
        
        this.updateAttackProgress(0);
        
        const steps = [
            {text: '[1/5] Scanning for wireless networks...', progress: 20},
            {text: '[2/5] Capturing WPA handshake...', progress: 40},
            {text: '[3/5] Running dictionary attack...', progress: 60},
            {text: '[4/5] Cracking WPA2 encryption...', progress: 80},
            {text: '[5/5] Establishing connection...', progress: 95}
        ];
        
        for (let step of steps) {
            this.addTerminalLine(step.text);
            this.updateAttackProgress(step.progress);
            await this.delay(1200);
        }
        
        const password = this.generateWifiPassword();
        
        this.updateAttackProgress(100);
        
        this.addTerminalLine('');
        this.addTerminalLine('=== WIFI ACCESS GRANTED ===');
        this.addTerminalLine(`Network: ${networkName}`);
        this.addTerminalLine(`Password: ${password}`);
        this.addTerminalLine(`Security: WPA2`);
        this.addTerminalLine(`Signal: Excellent`);
        this.addTerminalLine('===========================');
        
        this.updateHackingStatus('WIFI ACCESS GRANTED');
        
        this.isHacking = false;
        
        setTimeout(() => {
            this.updateAttackProgress(0);
            this.updateHackingStatus('READY FOR COMMANDS');
        }, 3000);
    }
    
    async scanWifiNetworks() {
        this.addTerminalLine('Scanning for available WiFi networks...');
        this.updateHackingStatus('SCANNING WIFI NETWORKS');
        
        await this.delay(2000);
        
        const networks = [
            { name: 'Home-Network', strength: '●●●●○', security: 'WPA2' },
            { name: 'Office-WiFi', strength: '●●●○○', security: 'WPA2' },
            { name: 'Free-Public', strength: '●●○○○', security: 'Open' },
            { name: 'Neighbor_5G', strength: '●●●●●', security: 'WPA3' },
            { name: 'Cafe_Guest', strength: '●●●○○', security: 'WPA2' }
        ];
        
        this.addTerminalLine('');
        this.addTerminalLine('=== AVAILABLE NETWORKS ===');
        networks.forEach(network => {
            this.addTerminalLine(`${network.name} | Strength: ${network.strength} | Security: ${network.security}`);
        });
        this.addTerminalLine('===========================');
        this.addTerminalLine('Type "wifi" to attempt hack on any network');
        
        this.updateHackingStatus('WIFI NETWORKS FOUND');
        
        setTimeout(() => {
            this.updateHackingStatus('READY FOR COMMANDS');
        }, 2000);
    }
    
    async useHackingTool(toolName, toolKey) {
        if (this.isHacking) {
            this.addTerminalLine('Another hacking operation in progress...');
            return;
        }
        
        this.isHacking = true;
        this.addTerminalLine(`Initializing ${toolName}...`);
        this.updateHackingStatus(`RUNNING: ${toolName.toUpperCase()}`);
        
        const toolActions = {
            'port_scan': this.runPortScan.bind(this),
            'brute_force': this.runBruteForce.bind(this),
            'firewall_bypass': this.runFirewallBypass.bind(this),
            'data_decrypt': this.runDataDecrypt.bind(this),
            'sql_injection': this.runSQLInjection.bind(this),
            'phishing': this.runPhishingAttack.bind(this),
            'ddos': this.runDDoSAttack.bind(this),
            'keylogger': this.runKeylogger.bind(this),
            'virus': this.runVirusDeployment.bind(this),
            'ransomware': this.runRansomwareAttack.bind(this)
        };
        
        if (toolActions[toolKey]) {
            await toolActions[toolKey]();
        }
        
        this.isHacking = false;
        this.updateHackingStatus('READY FOR COMMANDS');
    }
    
    async runPortScan() {
        this.updateAttackProgress(0);
        await this.delay(1000);
        this.addTerminalLine('Scanning target ports...');
        
        const ports = [
            'Port 21 - FTP - OPEN',
            'Port 22 - SSH - OPEN', 
            'Port 80 - HTTP - OPEN',
            'Port 443 - HTTPS - OPEN',
            'Port 3389 - RDP - FILTERED',
            'Port 8080 - HTTP-ALT - OPEN'
        ];
        
        for (let i = 0; i < ports.length; i++) {
            await this.delay(500);
            this.addTerminalLine(`[+] ${ports[i]}`);
            this.updateAttackProgress(Math.round((i + 1) * (100 / ports.length)));
        }
        
        this.addTerminalLine('Port scan completed. 4 ports open.');
    }
    
    async runBruteForce() {
        this.addTerminalLine('Starting brute force attack...');
        
        for (let i = 0; i <= 100; i += 10) {
            await this.delay(200);
            this.addTerminalLine(`Progress: ${i}% | Attempts: ${i * 50}`);
            this.updateAttackProgress(i);
        }
        
        this.addTerminalLine('[SUCCESS] Password found: ********');
    }
    
    async runFirewallBypass() {
        this.addTerminalLine('Analyzing firewall configuration...');
        await this.delay(1500);
        this.updateAttackProgress(25);
        this.addTerminalLine('[!] Cisco ASA Firewall detected');
        await this.delay(1000);
        this.updateAttackProgress(50);
        this.addTerminalLine('Injecting malicious packets...');
        await this.delay(1200);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] Firewall bypassed. Stealth mode activated.');
    }
    
    async runDataDecrypt() {
        this.addTerminalLine('Initializing AES-256 decryption...');
        
        const sequences = ['██████████', '▓▓▓▓▓▓▓▓▓▓', '▒▒▒▒▒▒▒▒▒▒', '░░░░░░░░░░'];
        for (let i = 0; i < sequences.length; i++) {
            this.addTerminalLine(`Decrypting: ${sequences[i]}`);
            this.updateAttackProgress((i + 1) * 25);
            await this.delay(800);
        }
        
        this.addTerminalLine('[SUCCESS] Data decrypted successfully.');
        this.addTerminalLine('Extracted: confidential_data.zip');
    }
    
    async runSQLInjection() {
        this.addTerminalLine('Testing for SQL injection vulnerabilities...');
        await this.delay(1200);
        this.updateAttackProgress(30);
        this.addTerminalLine('[!] MySQL database detected');
        await this.delay(1000);
        this.updateAttackProgress(60);
        this.addTerminalLine('Injecting UNION SELECT payload...');
        await this.delay(1500);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] Database compromised. Dumping user tables...');
    }
    
    async runPhishingAttack() {
        this.addTerminalLine('Crafting phishing email template...');
        await this.delay(1200);
        this.updateAttackProgress(25);
        this.addTerminalLine('Setting up fake login page...');
        await this.delay(1000);
        this.updateAttackProgress(50);
        this.addTerminalLine('Sending to target list...');
        await this.delay(1500);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] 3 credentials captured.');
    }
    
    async runDDoSAttack() {
        this.addTerminalLine('Initializing botnet connection...');
        await this.delay(1000);
        this.updateAttackProgress(25);
        this.addTerminalLine('Connected to 1,247 zombie devices');
        await this.delay(800);
        this.updateAttackProgress(50);
        this.addTerminalLine('Flooding target with SYN packets...');
        await this.delay(1200);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] Target service unavailable.');
    }
    
    async runKeylogger() {
        this.addTerminalLine('Deploying keylogger payload...');
        await this.delay(1500);
        this.updateAttackProgress(50);
        this.addTerminalLine('[SUCCESS] Keylogger active. Monitoring keystrokes...');
        await this.delay(1000);
        this.updateAttackProgress(100);
        this.addTerminalLine('Captured: username***, password***, email***');
    }
    
    async runVirusDeployment() {
        this.addTerminalLine('Packaging malware payload...');
        await this.delay(1200);
        this.updateAttackProgress(33);
        this.addTerminalLine('Creating backdoor...');
        await this.delay(1000);
        this.updateAttackProgress(66);
        this.addTerminalLine('Deploying to target system...');
        await this.delay(1500);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] Virus deployed. System compromised.');
    }
    
    async runRansomwareAttack() {
        this.addTerminalLine('Encrypting target files...');
        await this.delay(1200);
        this.updateAttackProgress(33);
        this.addTerminalLine('Generating ransom note...');
        await this.delay(1000);
        this.updateAttackProgress(66);
        this.addTerminalLine('Locking system access...');
        await this.delay(1500);
        this.updateAttackProgress(100);
        this.addTerminalLine('[SUCCESS] Ransomware activated. Payment required.');
    }
    
    executeSystemCommand(cmd) {
        switch(cmd) {
            case 'clear':
                this.terminal.innerHTML = '';
                break;
            case 'help':
                this.showHelp();
                break;
            case 'cheatsheet':
                this.showCheatSheet();
                break;
            case 'status':
                this.showStatus();
                break;
        }
    }
    
    showHelp() {
        const helpText = [
            "=== HACKER TERMINAL HELP ===",
            "Basic Commands:",
            "help - Show this help message",
            "clear - Clear terminal",
            "status - Show system status",
            "cheatsheet - Show secret commands",
            "",
            "Secret hacking commands are hidden...",
            "Try common hacking terms!",
            "============================="
        ];
        
        helpText.forEach(line => this.addTerminalLine(line));
    }
    
    showCheatSheet() {
        this.addTerminalLine("=== SECRET CHEAT SHEET ===");
        this.addTerminalLine("SOCIAL MEDIA:");
        this.addTerminalLine("facebook, instagram, twitter, linkedin");
        this.addTerminalLine("tiktok, whatsapp, telegram, gmail, youtube, snapchat");
        this.addTerminalLine("");
        this.addTerminalLine("WIFI HACKING:");
        this.addTerminalLine("wifi, available_wifi, hotspot");
        this.addTerminalLine("");
        this.addTerminalLine("HACKING TOOLS:");
        this.addTerminalLine("port_scan, brute_force, firewall_bypass");
        this.addTerminalLine("data_decrypt, sql_injection, phishing");
        this.addTerminalLine("ddos, keylogger, virus, ransomware");
        this.addTerminalLine("===========================");
    }
    
    showStatus() {
        const status = [
            "=== SYSTEM STATUS ===",
            "User: root",
            "Access Level: Admin",
            "Anonymity: Tor Network",
            "Firewall: Bypassed",
            "Location: Hidden",
            "Status: Operational",
            "====================="
        ];
        
        status.forEach(line => this.addTerminalLine(line));
    }
    
    generateFakePassword() {
        const patterns = [
            `P@ssw0rd${Math.floor(Math.random() * 1000)}`,
            `Secure${Math.floor(Math.random() * 100)}!`,
            `Admin${Math.floor(Math.random() * 1000)}#`,
            `User${Math.floor(Math.random() * 10000)}!`,
            `Temp${Math.floor(Math.random() * 1000)}@`
        ];
        return patterns[Math.floor(Math.random() * patterns.length)];
    }
    
    generateWifiPassword() {
        const patterns = [
            `WPA${Math.floor(Math.random() * 10000)}Key`,
            `SecureNet${Math.floor(Math.random() * 1000)}`,
            `Home${Math.floor(Math.random() * 10000)}`,
            `Wireless${Math.floor(Math.random() * 1000)}!`,
            `Network${Math.floor(Math.random() * 10000)}`
        ];
        return patterns[Math.floor(Math.random() * patterns.length)];
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, starting Hacker Terminal...');
    window.hackerTerminal = new HackerTerminal();
});