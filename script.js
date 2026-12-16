// --- Channel Data Configuration Page 1 ---
const channelPages = [
    [
        { id: 'disc', title: '', type: 'disc', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">Game Channel</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/disc-banner.png" alt="Disc"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">This is currently under development.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='game.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'profile', title: 'All About Me', type: 'profile', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">About Me Channel</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/avatar.png" alt="Profile"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">Get to know me!</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='about.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'photo', title: 'Photo Channel', type: 'photo', content: `
            <div class="menu-photo-intro">
                <div class="photo-header">
                    <h2 style="color:#cc3382;">Photo Channel</h2>
                </div>
                <div class="photo-corkboard">
                    <div class="polaroid-row">
                        <div class="polaroid p-left"><img src="images/photo-banner.png" alt="Cat"></div>
                    </div>
                    <p class="photo-tagline" style="color:#cc3382;">Photos of my finished projects.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='photo.html'">Start</button>
                </div>
            </div>
        ` },
        { id: 'shop', title: 'Shop Channel', type: 'shop', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">Shop Channel</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/shop.png" alt="Shop"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">THIS CHANNEL IS NOT READY.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='shop.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'forecast', title: 'Forecast Channel', type: 'forecast', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">Forecast Channel</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/forecast.png" alt="Forecast"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">THIS CHANNEL IS NOT READY. The projects I am working on.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='forecast.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'news', title: 'News Channel', type: 'news', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">News Channel</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/news.png" alt="News"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">Professional Work.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='news.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' }
    ],
    // Page 2 Channels
    [
        { id: 'extras', title: 'Extras', type: 'extras', content: `
            <div class="menu-photo-intro">
                <div class="photo-header"><h2 style="color:#cc3382;">Extras</h2></div>
                <div class="photo-corkboard">
                    <div class="polaroid-row"><div class="polaroid"><img src="images/extras.png" alt="Extras"></div></div>
                    <p class="photo-tagline" style="color:#cc3382;">THIS CHANNEL IS NOT READY. About this website.</p>
                </div>
                <div class="photo-footer">
                    <button class="menu-btn" onclick="closeModal()">Menu</button>
                    <button class="menu-btn primary" onclick="window.location.href='extras.html'">Start</button>
                </div>
            </div>` 
        },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' },
        { id: 'empty', title: '', type: 'empty' }
    ]
];

let currentPage = 0;

// Render Channel Grid
function renderChannels() {
    const grid = document.getElementById('channelsGrid');
    grid.innerHTML = '';
    
    channelPages[currentPage].forEach(channel => {
        const div = document.createElement('div');
        
        if (channel.type === 'empty') {
            div.className = 'menu-channel empty';
            div.innerHTML = '<div class="channel-watermark"> </div>';
        } else {
            div.className = `menu-channel ${channel.type}`;
            let innerHTML = `<div class="channel-inner">`;
            
            if (channel.type === 'disc') {
                innerHTML += `<div style="width:60px; height:60px; border-radius:50%; background:linear-gradient(135deg, #e0e0e0, #f5f5f5); border:4px solid #fff; box-shadow:0 2px 5px rgba(0,0,0,0.1); display:flex; align-items:center; justify-content:center;"><div style="width:20px; height:20px; border-radius:50%; background:#ccc; border:2px solid #fff;"></div></div>`;
            } else if (channel.type === 'profile') {
                innerHTML += `<div style="font-size:24px;"></div>`;
            } else if (channel.type === 'shop') {
                innerHTML += `<div style="font-size:24px; color:#00a4e4;"> </div>`;
            } else if (channel.type === 'forecast') {
                innerHTML += `<div style="font-size:24px;"></div>`;
            } else if (channel.type === 'news') {
                innerHTML += `<div style="font-size:24px;"></div>`;
            } else if (channel.type === 'photo') {
                innerHTML += `<div style="font-size:24px;"> </div>`;
            } else if (channel.type === 'internet') {
                innerHTML += `<div style="font-size:24px;"> </div>`;
            } else {
                innerHTML += `<div style="font-size:24px;">⭐</div>`;
            }

            if (channel.title) {
                innerHTML += `<div class="channel-title">${channel.title}</div>`;
            }
            innerHTML += `</div>`;
            div.innerHTML = innerHTML;

            div.onclick = () => {
                playClickSound();
                openModal(channel.content);
            };
            div.onmouseenter = () => playHoverSound();
        }
        grid.appendChild(div);
    });
}

function switchPage(direction) {
    playClickSound();
    currentPage = (currentPage + direction + channelPages.length) % channelPages.length;
    renderChannels();
}

// --- Modals ---
function openModal(htmlContent) {
    document.getElementById('modalBody').innerHTML = htmlContent;
    document.getElementById('channelModal').classList.add('active');
}

function closeModal() {
    playClickSound();
    document.getElementById('channelModal').classList.remove('active');
}

function openSystemOptions() {
    playClickSound();
    openModal(`<h2 style="color:#555; margin-bottom:10px;">System Settings</h2><p style="color:#666; margin-bottom:15px;">Configure system audio, sensors, and data management.</p><button onclick="alert('Settings saved!')" style="padding:8px 16px; background:#555; color:white; border:none; border-radius:6px; cursor:pointer;">System Update</button>`);
}

function openMessageBoard() {
    playClickSound();
    openModal(`
        <div style="text-align:center; padding: 10px;">
