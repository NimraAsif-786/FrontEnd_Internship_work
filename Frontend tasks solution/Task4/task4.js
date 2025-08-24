 
    // Dummy Blog Data
    const posts = [
      { title: "Exploring JavaScript ES6", category: "Tech", img: "https://picsum.photos/id/180/400/200", desc: "An intro to ES6 features...", date: "2025-08-01" },
      { title: "Best Street Food in Italy", category: "Food", img: "https://picsum.photos/id/292/400/200", desc: "Discover the amazing flavors...", date: "2025-08-05" },
      { title: "Trip to Northern Pakistan", category: "Travel", img: "https://picsum.photos/id/1022/400/200", desc: "Experience breathtaking views...", date: "2025-08-08" },
      { title: "Why Learn Web Development?", category: "Tech", img: "https://picsum.photos/id/11/400/200", desc: "Career opportunities and growth...", date: "2025-08-10" },
      { title: "Top 10 Pasta Recipes", category: "Food", img: "https://picsum.photos/id/1080/400/200", desc: "Delicious homemade pasta recipes...", date: "2025-08-12" },
      { title: "Backpacking Across Europe", category: "Travel", img: "https://picsum.photos/id/1044/400/200", desc: "A budget-friendly travel guide...", date: "2025-08-15" },
      { title: "AI in Everyday Life", category: "Tech", img: "https://picsum.photos/id/1049/400/200", desc: "How AI is changing our world...", date: "2025-08-17" }
    ];

    const postsPerPage = 3;
    let crntPg = 1;

    const Container = document.getElementById("postsContainer");
    const searchInput = document.getElementById("search");
    const categorySlct = document.getElementById("category");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    function renderPosts() {
      const searchTerm = searchInput.value.toLowerCase();
      const slctedCategory = categorySlct.value;

      let filtered = posts.filter(p =>
        p.title.toLowerCase().includes(searchTerm) &&
        (slctedCategory === "All" || p.category === slctedCategory)
      );

      // calculating indexes of posts

      const start = (crntPg - 1) * postsPerPage;   //for crntpg =1; start = 0, end = 3 then show posts with indexes 0,1,2
      const end = start + postsPerPage;
      const visiblePosts = filtered.slice(start, end);  //slice will pick only the posts between start and end.

      Container.innerHTML = visiblePosts.map(post => `
        <div class="card">
          <img src="${post.img}" alt="${post.title}">
          <div class="card-content">
            <h3>${post.title}</h3>
            <div class="date">${post.date} | ${post.category}</div>
            <p>${post.desc}</p>
          </div>
        </div>
      `).join("");

      // container.innerHTML   => means insert cards into container.
      // join("") => combines all cards into one big HTML string.


      prevBtn.disabled = crntPg === 1;
      nextBtn.disabled = end >= filtered.length;
    }

    // Event Listeners

    searchInput.addEventListener("input", () => { crntPg = 1; renderPosts(); });
    categorySlct.addEventListener("change", () => { crntPg = 1; renderPosts(); });
    prevBtn.addEventListener("click", () => { if (crntPg > 1) crntPg--; renderPosts(); });
    nextBtn.addEventListener("click", () => { crntPg++; renderPosts(); });

    // Initial Render
    renderPosts();
 