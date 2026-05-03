(function() {
    "use strict";
    
    // --- GLOBAL CONFIG ---
    window.MYEQARAT_CONFIG = {
        mapTiles: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        mapAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    };
    
    // --- AUTH & SECURITY SYNC ---
    const checkUserStatus = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser && currentUser.email) {
            const users = JSON.parse(localStorage.getItem('myeqarat_users') || '[]');
            const updated = users.find(u => u.email === currentUser.email);
            if (!updated) { localStorage.removeItem('currentUser'); location.reload(); }
            else if (updated.status === 'banned') {
                localStorage.removeItem('currentUser');
                alert(document.documentElement.lang === 'ar' ? 'تم حظر حسابك' : 'Your account is banned');
                location.href = 'index.html';
            }
        }
    };
    checkUserStatus();

    // --- SHARED DATA (Nationwide High-Fidelity Seeding) ---
    const PREMIUM_LISTINGS = [];

    // --- CONFIG & STATE ---
    const currentLang = document.documentElement.lang || 'ar';
    const isEnglish = currentLang === 'en';
    const isKurdish = currentLang === 'ku';

    // Hydrate Data - Hardened
    let listings = [...PREMIUM_LISTINGS];
    try {
        const local = localStorage.getItem('myeqarat_listings');
        if (local) {
            let parsed = JSON.parse(local).filter(p => p && typeof p.address === 'object'); 
            const premiumIds = PREMIUM_LISTINGS.map(l => l.id);
            listings = [...PREMIUM_LISTINGS, ...parsed.filter(p => !premiumIds.includes(p.id))];
        }
    } catch(e) { console.error('Data Hydration Failed', e); }
    window.propertyData = listings;

    // --- UI TOOLS ---
    const formatPrice = (p) => {
        const f = new Intl.NumberFormat(isEnglish ? 'en-US' : (isKurdish ? 'ckb-IQ' : 'ar-IQ')).format(p);
        return `${f} ${isEnglish ? 'IQD' : 'د.ع'}`;
    };

    const renderProperties = (data) => {
        const grid = document.getElementById('propertyGrid');
        if (!grid) return;
        grid.innerHTML = '';
        
        const active = data.filter(p => !p.status || ['active', 'available', 'featured'].includes(p.status));
        active.forEach(prop => {
            const card = document.createElement('a');
            card.href = `property-details${isEnglish ? '-en' : (isKurdish ? '-ku' : '')}.html`;
            card.className = 'property-card';
            card.setAttribute('data-id', prop.id);
            card.onclick = () => { 
                localStorage.setItem('current_view_property', JSON.stringify(prop)); 
                const prefix = currentLang === 'ar' ? '' : `-${currentLang}`;
                location.href = `property-details${prefix}.html`;
            };
            
            card.innerHTML = `
                <article>
                    <div class="card-image-wrapper">
                        <img src="${prop.image}" class="card-image" onerror="this.src='https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600'">
                        <div class="card-badges">
                            ${(prop.badges && prop.badges[currentLang]) ? `<span class="badge badge-primary">${prop.badges[currentLang]}</span>` : ''}
                        </div>
                    </div>
                    <div class="card-content">
                        <h3 class="property-price">${formatPrice(prop.price)}</h3>
                        <p class="property-address"><i class="fa-solid fa-location-dot"></i> ${prop.address[currentLang] || prop.address.ar}</p>
                        <hr style="border:0; border-top:1px solid #eee; margin:15px 0;">
                        <div class="property-features">
                            <span><i class="fa-solid fa-bed"></i> ${prop.rooms} ${currentLang==='en'?'Rooms':(currentLang==='ku'?'ژوور':'غرف')}</span>
                            <span><i class="fa-solid fa-maximize"></i> ${prop.area} م²</span>
                        </div>
                        <div class="card-footer" style="padding-top:15px; border-top:1px solid #f5f5f5; display:flex; justify-content:space-between; align-items:center;">
                            <div class="agent-info" style="font-size:0.85rem; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
                                <div style="width:24px; height:24px; background:var(--primary); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center;">${(prop.agent && prop.agent.name ? prop.agent.name : 'D')[0]}</div>
                                <span><b>${prop.agent && prop.agent.name ? prop.agent.name : (currentLang==='ar'?'الوكيل المعتمد':(currentLang==='ku'?'بریکاری باوەڕپێکراو':'Verified Agent'))}</b></span>
                            </div>
                        </div>
                    </div>
                </article>
            `;
            grid.appendChild(card);
        });
        
        // Map sync
        if (typeof L !== 'undefined' && document.getElementById('map')) {
            if (!window.myeqaratMap) {
                window.myeqaratMap = L.map('map').setView([33.3152, 44.3661], 6);
                L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                    attribution: '&copy; MyEqarat Iraq'
                }).addTo(window.myeqaratMap);
                window.myeqaratMarkers = L.layerGroup().addTo(window.myeqaratMap);
            }
            
            window.myeqaratMarkers.clearLayers();
            active.forEach(p => {
                const marker = L.marker([p.lat, p.lng]).addTo(window.myeqaratMarkers);
                const popupContent = `
                    <div style="font-family:'Cairo', sans-serif; text-align:right; min-width:150px;">
                        <img src="${p.image}" style="width:100%; height:80px; object-fit:cover; border-radius:8px; margin-bottom:8px;">
                        <div style="font-weight:800; color:var(--primary);">${formatPrice(p.price)}</div>
                        <div style="font-size:0.8rem; color:#64748B;">${p.address[currentLang] || p.address.ar}</div>
                        <button onclick="window.viewPropertyDetails(${p.id})" 
                                style="width:100%; margin-top:8px; background:var(--primary); color:white; border:none; padding:5px; border-radius:6px; cursor:pointer; font-size:0.75rem;">
                            ${currentLang==='ar'?'عرض التفاصيل':(currentLang==='ku'?'پیشاندانی وردەکاری':'View Details')}
                        </button>
                    </div>
                `;
                marker.bindPopup(popupContent);
            });
        }
    };

    window.viewPropertyDetails = (id) => {
        const prop = window.propertyData.find(p => p.id === id);
        if (prop) {
            localStorage.setItem('current_view_property', JSON.stringify(prop));
            const prefix = currentLang === 'ar' ? '' : `-${currentLang}`;
            location.href = `property-details${prefix}.html`;
        }
    };

    // --- Search & Filters ---
    window.handleMainSearch = () => {
        const query = document.getElementById('mainSearch').value.toLowerCase();
        if (!query) { resetFilters(); return; }
        
        const filtered = window.propertyData.filter(p => {
            const matchTitle = (p.title[currentLang] || p.title.ar || '').toLowerCase().includes(query);
            const matchAddr = (p.address[currentLang] || p.address.ar || '').toLowerCase().includes(query);
            const matchGov = (p.govId || '').toLowerCase().includes(query);
            return matchTitle || matchAddr || matchGov;
        });
        renderProperties(filtered);
    };

    window.applyFilters = () => {
        const type = document.getElementById('typeFilter').value;
        const rooms = document.getElementById('bedroomFilter').value;
        
        let filtered = window.propertyData;
        
        if (type) filtered = filtered.filter(p => (p.type.en === type || p.type.ar === type || p.type.ku === type));
        if (rooms) filtered = filtered.filter(p => p.rooms >= parseInt(rooms));
        
        renderProperties(filtered);
    };

    const resetFilters = () => {
        renderProperties(window.propertyData);
    };

    // --- BOOT ---
    const boot = () => {
        if (location.href.includes('property-details')) {
            // Logic handled within individual detail pages for precision, 
            // but we ensure global data is available.
        }
        renderProperties(window.propertyData);

        // Attach listeners
        const sBtn = document.querySelector('.search-container-v2 button');
        if (sBtn) sBtn.onclick = window.handleMainSearch;
        
        const tf = document.getElementById('typeFilter');
        if (tf) tf.onchange = window.applyFilters;
        
        const bf = document.getElementById('bedroomFilter');
        if (bf) bf.onchange = window.applyFilters;

        // City Card Listeners
        document.querySelectorAll('.n-card').forEach(card => {
            card.onclick = () => {
                const cityId = card.getAttribute('data-city');
                if (cityId) {
                    const filtered = window.propertyData.filter(p => (p.govId || '').toLowerCase() === cityId.toLowerCase());
                    renderProperties(filtered);
                    
                    // Reactive Map: Move to city
                    const govData = IRAQ_GEO.governorates.find(g => g.id === cityId.toLowerCase());
                    if (govData && window.myeqaratMap) {
                        window.myeqaratMap.setView([govData.lat, govData.lng], 12, { animate: true });
                    }

                    document.getElementById('propertyGrid')?.scrollIntoView({ behavior: 'smooth' });
                }
            };
        });

        // Pill Listeners (Hero Region Filters)
        const pills = document.querySelectorAll('.region-pills .pill');
        if (pills.length > 0) {
            pills.forEach(pill => {
                pill.onclick = () => {
                    pills.forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    
                    const text = pill.innerText.trim().toLowerCase();
                    let filtered = window.propertyData;
                    
                    if (!text.includes('all') && !text.includes('جميع') && !text.includes('هەموو')) {
                        let cityId = '';
                        if (text.includes('erbil') || text.includes('أربيل') || text.includes('هەولێر')) cityId = 'erbil';
                        else if (text.includes('baghdad') || text.includes('بغداد') || text.includes('بەغدا')) cityId = 'baghdad';
                        else if (text.includes('sulaymaniyah') || text.includes('السليمانية') || text.includes('سلێمانی')) cityId = 'sulaymaniyah';
                        else if (text.includes('duhok') || text.includes('دهوك') || text.includes('دهۆک')) cityId = 'duhok';
                        else if (text.includes('basra') || text.includes('البصرة') || text.includes('بەسرە')) cityId = 'basra';
                        
                        if (cityId) {
                            filtered = window.propertyData.filter(p => (p.govId || '').toLowerCase() === cityId);
                            
                            // Map sync if available
                            const govData = IRAQ_GEO.governorates.find(g => g.id === cityId);
                            if (govData && window.myeqaratMap) {
                                window.myeqaratMap.setView([govData.lat, govData.lng], 12, { animate: true });
                            }
                        }
                    } else if (window.myeqaratMap) {
                        window.myeqaratMap.setView([33.3152, 44.3661], 6, { animate: true });
                    }
                    
                    renderProperties(filtered);
                    document.getElementById('propertyGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                };
            });
        }

        // --- iOS Native App Experience Enforcer ---
        const enforceAppExperience = () => {
            let viewport = document.querySelector('meta[name="viewport"]');
            if (viewport) {
                viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
            }
            
            if (!document.querySelector('meta[name="apple-mobile-web-app-capable"]')) {
                const appleMeta = document.createElement('meta');
                appleMeta.name = 'apple-mobile-web-app-capable';
                appleMeta.content = 'yes';
                document.head.appendChild(appleMeta);
                
                const appleStatus = document.createElement('meta');
                appleStatus.name = 'apple-mobile-web-app-status-bar-style';
                appleStatus.content = 'default';
                document.head.appendChild(appleStatus);
            }

            if (window.innerWidth <= 768) {
                const navLinks = document.querySelectorAll('.nav-links a');
                navLinks.forEach(link => {
                    if (!link.querySelector('.nav-icon-mobile')) {
                        const text = link.innerText.trim().toLowerCase();
                        let iconClass = 'fa-compass';
                        if (text.includes('sale') || text.includes('للبيع') || text.includes('فرۆشتن') || text.includes('home') || text.includes('الرئيسية')) {
                            iconClass = 'fa-house';
                        } else if (text.includes('project') || text.includes('مشاريع') || text.includes('پرۆژە')) {
                            iconClass = 'fa-building';
                        } else if (text.includes('agent') || text.includes('وكلاء') || text.includes('بریکار')) {
                            iconClass = 'fa-user-tie';
                        } else if (text.includes('price') || text.includes('أسعار') || text.includes('نرخەکانی') || text.includes('اسعار')) {
                            iconClass = 'fa-chart-line';
                        }
                        const icon = document.createElement('i');
                        icon.className = `fa-solid ${iconClass} nav-icon-mobile`;
                        link.insertBefore(icon, link.firstChild);
                    }
                });
            }
        };
        enforceAppExperience();
    };

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
    else { boot(); }
    
    // Fallback UI Search Fix
    document.querySelectorAll('.filter-pill, .filter-select').forEach(el => {
        el.addEventListener('click', () => {
            console.log('Filter tapped');
        });
    });

    window.startMatchingWizard = () => {
        alert('AI Matching Wizard simulation started. (Backend connection pending)');
    };

})();
