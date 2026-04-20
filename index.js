import{a as m,S as d,i}from"./assets/vendor-Cu43xbyG.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=a(e);fetch(e.href,t)}})();const g="https://pixabay.com/api/",h="55309008-edb7c4bb1c6dba6c84cf593ac";function y(o){const s=new URLSearchParams({key:h,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0});return m.get(`${g}?${s}`).then(a=>a.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),b=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(o){const s=o.map(({webformatURL:a,largeImageURL:n,tags:e,likes:t,views:r,comments:p,downloads:u})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${n}">
            <img
              class="gallery-image"
              src="${a}"
              alt="${e}"
            />
          </a>
          <div class="info">
            <p class="info-item">
              <span class="info-label">Likes</span>
              <span>${t}</span>
            </p>
            <p class="info-item">
              <span class="info-label">Views</span>
              <span>${r}</span>
            </p>
            <p class="info-item">
              <span class="info-label">Comments</span>
              <span>${p}</span>
            </p>
            <p class="info-item">
              <span class="info-label">Downloads</span>
              <span>${u}</span>
            </p>
          </div>
        </li>
      `).join("");l.insertAdjacentHTML("beforeend",s),b.refresh()}function S(){l.innerHTML=""}function w(){c.classList.add("is-visible")}function v(){c.classList.remove("is-visible")}const f=document.querySelector(".form");f.addEventListener("submit",x);function x(o){o.preventDefault();const s=o.currentTarget.elements["search-text"].value.trim();s&&(S(),w(),y(s).then(a=>{if(!a.hits||a.hits.length===0){i.show({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",backgroundColor:"#ef4040",messageColor:"#fafafb",maxWidth:"432px",timeout:3e3,close:!0});return}L(a.hits)}).catch(()=>{i.show({message:"Something went wrong. Please try again!",position:"topRight",backgroundColor:"#ef4040",messageColor:"#fafafb",maxWidth:"432px",timeout:3e3,close:!0})}).finally(()=>{v(),f.reset()}))}
//# sourceMappingURL=index.js.map
