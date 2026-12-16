window.BOCA_PRODUCTS = {
  bocaAberta: { id:"bocaAberta", name:"BOCA ABERTA", category:"Hambúrgueres", price:6500, description:"Carne 100g x2, ovo x2, queijo cheddar, cebola caramelizada, bacon, molho especial da casa e batata extra.", image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=82" },
  gocaSemJuizo: { id:"gocaSemJuizo", name:"GOCA SEM JUÍZO", category:"Hambúrgueres", price:5000, description:"Pão de frango empanado, queijo cheddar, fiambre, batata palha e molho especial da casa.", image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=82" },
  semVergonha: { id:"semVergonha", name:"SEM VERGONHA", category:"Hambúrgueres", price:5000, description:"Carne 100g, ovo, chouriço, fiambre, cheddar, molhos, batata palha e bacon.", image:"https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=800&q=82" },
  mataFome: { id:"mataFome", name:"MATA FOME", category:"Hambúrgueres", price:5000, description:"Carne 100g, ovo, chouriço, fiambre, queijo, molhos, batata palha e bacon.", image:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=82" },
  dogMau: { id:"dogMau", name:"DOG MAU", category:"Lanches", price:2000, description:"Salsicha e ovo.", image:"https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=82" },
  doguito: { id:"doguito", name:"DOGUITO", category:"Lanches", price:1500, description:"", image:"https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=82" },
  refrigerante: { id:"refrigerante", name:"Refrigerante", category:"Bebidas", price:1000, description:"", image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=82" },
  sumos: { id:"sumos", name:"Sumos", category:"Bebidas", price:500, description:"", image:"https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=800&q=82" },
  agua: { id:"agua", name:"Água", category:"Bebidas", price:200, description:"200/400 Kz", image:"https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=82" },
  batata: { id:"batata", name:"Batata", category:"Extras", price:700, description:"", image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=82" },
  pote: { id:"pote", name:"Pote", category:"Extras", price:500, description:"", image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=82" },
  carneDeFrango: { id:"carneDeFrango", name:"CARNE DE FRANGO", category:"Fajitas", price:3000, description:"", image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=82" },
  gostaDeCarne: { id:"gostaDeCarne", name:"GOSTA DE CARNE", category:"Fajitas", price:4000, description:"", image:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=82" },
  quetalAmista: { id:"quetalAmista", name:"QUETAL AMISTA", category:"Fajitas", price:5000, description:"", image:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=82" },
  giganteBora: { id:"giganteBora", name:"GIGANTE BORA", category:"Fajitas", price:6000, description:"", image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=82" },
  cremoso: { id:"cremoso", name:"CREMOSO", category:"Gelados", price:1500, description:"", image:"https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=800&q=82" },
  chocoMix: { id:"chocoMix", name:"CHOCO MIX", category:"Gelados", price:2000, description:"Chocolate.", image:"https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=82" },
  oreoMania: { id:"oreoMania", name:"OREO MANIA", category:"Gelados", price:2500, description:"Chocolate + Oreo ou Ginguba.", image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=82" }
};

function renderMenuGrid(containerId, filter = "Todos") {
  const container = document.getElementById(containerId);
  if (!container) return;
  const products = Object.values(window.BOCA_PRODUCTS).filter(p => filter === "Todos" || p.category === filter);
  container.innerHTML = products.map(product => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-card-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-card-body">
        <h3>${product.name}</h3>
        ${product.description ? `<p>${product.description}</p>` : "<p>&nbsp;</p>"}
        <div class="product-footer">
          <span class="price">${formatKz(product.price)}</span>
          <button class="add-button" type="button" aria-label="Adicionar ${product.name}" data-add="${product.id}">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </article>
  `).join("");
  container.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => addToCart(button.dataset.add));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenuGrid("menuGrid");
  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderMenuGrid("menuGrid", button.dataset.filter);
    });
  });
});
