const predictBtn = document.getElementById('predictBtn');
const aiStatus = document.getElementById('aiStatus').querySelector('span');
const riskFill = document.getElementById('riskFill');
const riskMessage = document.getElementById('riskMessage');
const riskArea = document.getElementById('riskArea');
const alertBox = document.getElementById('alertBox');

predictBtn.addEventListener('click', () => {
    aiStatus.textContent = 'Predicting...';
    riskMessage.textContent = 'Analyzing data...';
    riskFill.style.width = '0%';

    setTimeout(() => {
        const risk = Math.floor(Math.random() * 101);
        riskFill.style.width = risk + '%';
        riskFill.textContent = risk + '%';
        aiStatus.textContent = 'Prediction Complete';

        if(risk < 30) riskMessage.textContent = 'Low Risk ✅';
        else if(risk < 70) riskMessage.textContent = 'Moderate Risk ⚠';
        else {
            riskMessage.textContent = 'High Risk 🔥';
            showAlert('⚠ High Disaster Risk Detected!');
        }

        // Update Radar Graph
        const angleStep = 360 / 5;
        let points = [];
        for(let i=0;i<5;i++){
            let rad = (angleStep*i - 90) * (Math.PI/180);
            let radius = (risk/100)*100; 
            let x = 50 + radius*Math.cos(rad)/2;
            let y = 50 + radius*Math.sin(rad)/2;
            points.push(`${x}% ${y}%`);
        }
        riskArea.style.clipPath = `polygon(${points.join(',')})`;

    },1500);
});

function showAlert(message){
    alertBox.textContent = message;
    alertBox.style.opacity = 1;
    setTimeout(()=>{alertBox.style.opacity = 0;},3000);
}
