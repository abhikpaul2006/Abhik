(function(){
  const cityInput = document.getElementById('city');
  const btn = document.getElementById('search');
  const card = document.getElementById('card');
  const condition = document.getElementById('condition');
  const temp = document.getElementById('temp');
  const humidity = document.getElementById('humidity');
  const wind = document.getElementById('wind');
  const error = document.getElementById('error');
  const progress = document.getElementById('progress');

  const apiKey = window.OWM_API_KEY || '';

  function setLoading(loading){
    progress.classList.toggle('hidden', !loading);
    btn.disabled = loading;
  }

  function showError(msg){
    if(!msg){ error.classList.add('hidden'); error.textContent=''; return; }
    error.textContent = msg;
    error.classList.remove('hidden');
  }

  async function fetchWeather(city){
    if(!apiKey){
      showError('Missing API key. Create web/config.js with window.OWM_API_KEY.');
      return;
    }
    setLoading(true);
    showError('');
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      const text = await res.text();
      if(!res.ok){ throw new Error(text || (`HTTP ${res.status}`)); }
      const obj = JSON.parse(text);
      const cond = (obj.weather && obj.weather.length>0) ? obj.weather[0].main : '-';
      const t = obj.main?.temp;
      const h = obj.main?.humidity;
      const w = obj.wind?.speed;
      condition.textContent = cond ?? '-';
      temp.textContent = (typeof t==='number') ? `${t.toFixed(1)}°C` : '-';
      humidity.textContent = (typeof h==='number') ? `${h}%` : '-';
      wind.textContent = (typeof w==='number') ? `${w.toFixed(1)} m/s` : '-';
      card.classList.remove('hidden');
    }catch(e){
      card.classList.add('hidden');
      showError(e.message || String(e));
    }finally{
      setLoading(false);
    }
  }

  btn.addEventListener('click', ()=>{
    const c = cityInput.value.trim();
    if(!c){ cityInput.focus(); showError('Enter a city'); return; }
    fetchWeather(c);
  });

  cityInput.addEventListener('keydown', (e)=>{
    if(e.key==='Enter'){ btn.click(); }
  });
})();


