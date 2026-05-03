window.agentData = [];

const currentLang = document.documentElement.lang || 'ar';

// Dynamic Database Sync:
// 1. Filter out any agent that has been banned/deleted in the Admin Panel
// 2. Inject any newly registered and approved agents from localStorage
try {
    const rawUsers = localStorage.getItem('myeqarat_users');
    if (rawUsers) {
        const liveUsers = JSON.parse(rawUsers);
        
        // Remove banned or deleted agents from the hardcoded list
        window.agentData = window.agentData.filter(staticAgent => {
            const matchedUser = liveUsers.find(u => u.name && u.name.toLowerCase() === staticAgent.name.toLowerCase());
            if (matchedUser && (matchedUser.status === 'banned' || matchedUser.status === 'deleted')) {
                return false; // Wipe them from the map!
            }
            return true;
        });
        
        // Add new active agents that were approved by Admin
        const newAgents = liveUsers.filter(u => u.role === 'agent' && u.status === 'active');
        newAgents.forEach((na, idx) => {
            if (!na.name) return;
            // Ensure they aren't already in the static list
            const exists = window.agentData.find(sa => sa.name.toLowerCase() === na.name.toLowerCase());
            if (!exists) {
                window.agentData.push({
                    id: 100 + idx,
                    name: na.name,
                    agency: na.agency || (currentLang==='ar'?'مكتب مستقل':(currentLang==='ku'?'نووسینگەی سەربەخۆ':'Independent Office')),
                    city: na.governorate || "Baghdad",
                    area: na.district || "Central",
                    lat: 33.3152 + (Math.random() * 0.05), // Random nearby coord
                    lng: 44.3661 + (Math.random() * 0.05),
                    image: `https://ui-avatars.com/api/?name=${encodeURIComponent(na.name)}&background=028090&color=fff`,
                    specialty: currentLang==='ar'?'عقارات عامة':(currentLang==='ku'?'خانووبەرەی گشتی':'General Real Estate'),
                    phone: na.phone || "+964 (XXX) XXX XXXX",
                    verified: true,
                    isElite: false
                });
            }
        });
    }
} catch(e) {
    console.error("Agents Sync Error:", e);
}
