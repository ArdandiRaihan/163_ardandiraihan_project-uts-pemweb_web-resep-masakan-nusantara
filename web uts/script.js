document.addEventListener('DOMContentLoaded', () => {
    const recipes = [
        {
            name: "Bebek Bumbu Hitam Madura",
            image: "Bebek bumbu hitam.jpg",
            history: "Bebek bumbu hitam adalah hidangan khas Madura yang terbuat dari bebek yang dimasak dengan bumbu hitam yang kaya rasa. Hidangan ini dikenal dengan cita rasa pedas, manis, dan gurih, sering disajikan dengan sambal dan lalapan.",
            ingredients: ["2 Ekor Bebek Besar", "1 Buah jeruk nipis", "1 Sdm asam rendam dengan 5 sdm air,ambil airnya", "air untuk merebus,secukupnya minyak untuk menumis"], 
            instructions: "1.Cuci bersih bebek dan hatinya. Potong2 sesuai selera. Lalu kucuri dgn jeruk nipis, diamkan sekitar 30mnt, bilas kembali. Siapkan bumbu halus. Larutkan asam dgn 4-5sdm Air, ambil airnya saja. 2.Tumis bumbu halus hingga harum dengan sedikit minyak goreng. Kemudian masukan daging bebek nya, aduk rata hingga daging berubah warna pucat. Kemudian tuang air, beri garam, penyedap dan gula. Masukan juga air asam jawanya. 3.Masak daging bebek sekitar 40mnt sampai empuk dan air menyusut. Aduk sesekali. Setelah itu angkat dagingnya, biarkan bumbu di dalam panci/wajan tambahkan sisa bumbu ungkep dgn minyak goreng. Masak dgn api kecil sambil terus diaduk2 sampai berubah menghitam. Hati2 gosong ya. Jangan lupa cek rasanya. Jika sudah pas, angkat. Sisihkan. 4.Selanjutnya, panaskan minyak goreng. Goreng daging bebek hingga matang kecoklatan. Angkat, sisihkan. 5.Sajikan bebek bersama bumbu hitamnya beserta lalapan atau sambal"
        },
        {
            name: "Sate Ayam",
            image: "sate.jpg",
            history: "Sate adalah makanan yang sangat populer di Indonesia. Terdiri dari potongan daging yang ditusuk dan dibakar, lalu disajikan dengan bumbu kacang atau bumbu lainnya. Setiap daerah memiliki variasi sate yang khas.",
            ingredients: ["500 gr daging ayam (fillet)", "Tusuk sate", "Bumbu kacang (kacang tanah, bawang putih, cabai, gula merah, air asam jawa)", "Kecap manis, jeruk limau, bawang merah iris"],
            instructions: "1. Potong dadu daging ayam, lumuri dengan sedikit bumbu. 2. Tusuk daging ke tusukan sate. 3. Bakar sate di atas arang hingga matang sambil diolesi kecap manis. 4. Sajikan dengan bumbu kacang, irisan bawang merah, dan perasan jeruk limau."
        },
        {
            name: "Nasi Goreng",
            image: "nasigoreng.jpg",
            history: "Nasi goreng adalah hidangan nasional Indonesia yang sangat sederhana namun lezat. Awalnya merupakan cara untuk memanfaatkan sisa nasi agar tidak terbuang.",
            ingredients: ["2 piring nasi putih dingin", "2 butir telur", "100 gr ayam suwir/udang", "Bumbu halus (bawang putih, bawang merah, cabai)", "Kecap manis, saus tiram, garam, merica", "Sayuran (sawi, kol)"],
            instructions: "1. Tumis bumbu halus hingga wangi. 2. Masukkan telur, orak-arik. Tambahkan ayam/udang dan sayuran. 3. Masukkan nasi, aduk rata. 4. Bumbui dengan kecap manis, saus tiram, garam, dan merica. Masak hingga semua tercampur rata."
        },
        {
            name: "Gado-gado",
            image: "gadogado.jpg",
            history: "Gado-gado adalah salad sayuran khas Indonesia yang disiram dengan saus kacang. Hidangan ini populer di seluruh nusantara dan sering disebut sebagai 'Indonesian Salad'.",
            ingredients: ["Sayuran rebus (kangkung, tauge, kacang panjang, kentang)", "Lontong/nasi", "Tahu dan tempe goreng", "Telur rebus", "Saus kacang", "Kerupuk"],
            instructions: "1. Tata semua sayuran rebus, lontong, tahu, tempe, dan telur di atas piring. 2. Siram dengan saus kacang yang sudah jadi. 3. Taburi dengan bawang goreng dan sajikan dengan kerupuk."
        },
        {
            name: "Soto Ayam",
            image: "soto.jpg",
            history: "Soto adalah sup tradisional Indonesia yang terbuat dari kaldu dan rempah-rempah. Soto ayam adalah varian yang paling umum, disajikan dengan suwiran ayam, soun, tauge, dan telur.",
            ingredients: ["1/2 ekor ayam", "2 liter air", "Bumbu halus (bawang merah, bawang putih, kemiri, kunyit, jahe)", "Serai, daun salam, daun jeruk", "Soun, tauge, seledri, bawang goreng, telur rebus"],
            instructions: "1. Rebus ayam hingga empuk, angkat dan suwir-suwir. 2. Tumis bumbu halus hingga harum, masukkan ke dalam kaldu rebusan ayam. 3. Tambahkan serai, daun salam, dan daun jeruk. Masak hingga mendidih. 4. Tata soun, tauge, dan suwiran ayam di mangkuk, siram dengan kuah soto panas. Sajikan dengan pelengkap."
        },
        {
            name: "Bakso",
            image: "bakso.jpg",
            history: "Bakso atau bola daging adalah hidangan yang sangat digemari di Indonesia, dipengaruhi oleh kuliner Tionghoa. Biasanya disajikan panas dengan kuah kaldu sapi, mi, bihun, dan sayuran.",
            ingredients: ["250 gr daging sapi giling", "50 gr tepung tapioka", "Bawang putih, garam, merica", "Kuah kaldu sapi", "Mi kuning, bihun, sawi hijau", "Bawang goreng, seledri"],
            instructions: "1. Campur daging giling, tepung tapioka, dan bumbu hingga rata. Bentuk menjadi bola-bola. 2. Rebus bola bakso dalam air mendidih hingga mengapung. 3. Siapkan mangkuk, isi dengan mi, bihun, dan sawi. 4. Letakkan bakso di atasnya, siram dengan kuah kaldu panas. Taburi bawang goreng dan seledri."
        },
        {
            name: "Gudeg",
            image: "gudeg.jpg",
            history: "Gudeg adalah makanan khas Yogyakarta yang terbuat dari nangka muda yang dimasak dengan santan dan gula aren selama berjam-jam. Rasanya manis dan legit.",
            ingredients: ["1 kg nangka muda", "500 ml santan kental", "Gula aren", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar)", "Daun salam, lengkuas, daun jati"],
            instructions: "1. Rebus nangka muda hingga empuk, tiriskan. 2. Masak nangka bersama santan, bumbu halus, gula aren, dan bumbu lainnya. 3. Gunakan api kecil dan masak selama beberapa jam hingga bumbu meresap dan kuah mengering. Sajikan dengan nasi dan lauk pelengkap."
        },
        {
            name: "Pempek",
            image: "pempek.jpg",
            history: "Pempek adalah makanan khas Palembang yang terbuat dari ikan dan sagu. Disajikan dengan saus cuka yang disebut 'cuko'. Konon, nama pempek berasal dari panggilan 'apek', sebutan untuk pria tua Tionghoa.",
            ingredients: ["500 gr daging ikan tenggiri giling", "400 gr tepung sagu", "Air, garam", "Bahan cuko: gula merah, air, cuka, bawang putih, cabai rawit, ebi"],
            instructions: "1. Campurkan daging ikan, air, dan garam. Uleni sambil ditambahkan tepung sagu sedikit demi sedikit hingga adonan kalis. 2. Bentuk adonan (misal: lenjer atau kapal selam dengan isian telur). 3. Rebus pempek hingga matang dan mengapung. 4. Goreng pempek sebelum disajikan. Potong-potong dan siram dengan cuko."
        },
        {
            name: "Opor Ayam",
            image: "opor.jpg",
            history: "Opor ayam adalah masakan ayam berkuah santan kekuningan yang sangat populer saat Lebaran. Rasanya gurih dan kaya rempah, namun tidak sekuat kari.",
            ingredients: ["1 ekor ayam, potong-potong", "800 ml santan", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar, jintan, kunyit)", "Serai, lengkuas, daun salam"],
            instructions: "1. Tumis bumbu halus hingga harum bersama serai, lengkuas, dan daun salam. 2. Masukkan potongan ayam, aduk hingga berubah warna. 3. Tuangkan santan, bumbui dengan garam dan gula. 4. Masak dengan api sedang hingga ayam empuk dan kuah mengental."
        },
        {
            name: "Sayur Asem",
            image: "sayurasem.jpg",
            history: "Sayur asem adalah masakan sayur khas Indonesia dengan cita rasa asam yang menyegarkan. Sangat cocok dinikmati di cuaca panas, biasanya disajikan dengan nasi, sambal, dan ikan asin.",
            ingredients: ["Jagung manis, labu siam, melinjo, kacang panjang, daun melinjo", "Air", "Bumbu halus (bawang merah, cabai, terasi)", "Asam jawa, lengkuas, daun salam, gula merah"],
            instructions: "1. Didihkan air, masukkan jagung, melinjo, dan labu siam. 2. Masukkan bumbu halus, asam jawa, lengkuas, dan daun salam. 3. Setelah sayuran setengah matang, masukkan kacang panjang dan daun melinjo. Bumbui dengan garam dan gula merah. Masak hingga semua sayuran matang."
        }
    ];

    const recipeList = document.getElementById('recipe-list');
    const modal = document.getElementById('recipe-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalHistory = document.getElementById('modal-history');
    const modalIngredients = document.getElementById('modal-ingredients');
    const modalInstructions = document.getElementById('modal-instructions');
    const closeButton = document.querySelector('.close-button');

    // Menampilkan semua resep di halaman utama
    recipes.forEach((recipe, index) => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <h3>${recipe.name}</h3>
        `;
        card.addEventListener('click', () => showRecipeDetail(recipe));
        recipeList.appendChild(card);
    });

    // Fungsi untuk menampilkan detail resep
    function showRecipeDetail(recipe) {
        // Sembunyikan daftar resep dan feedback
        document.getElementById('recipe-list').style.display = 'none';
        document.getElementById('feedback').style.display = 'none';

        // Tampilkan detail resep
        const detailDiv = document.getElementById('recipe-detail');
        detailDiv.classList.remove('hidden');

        document.getElementById('detail-title').textContent = recipe.name;
        document.getElementById('detail-image').src = recipe.image;
        document.getElementById('detail-history').textContent = recipe.history;

        const ingredientsList = document.getElementById('detail-ingredients');
        ingredientsList.innerHTML = '';
        recipe.ingredients.forEach(ingredient => {
            const li = document.createElement('li');
            li.textContent = ingredient;
            ingredientsList.appendChild(li);
        });

        document.getElementById('detail-instructions').innerHTML = recipe.instructions.split('. ').map(step => `<p>${step}.</p>`).join('');
    }

    // Fungsi untuk kembali ke beranda
    document.getElementById('back-button').addEventListener('click', () => {
        document.getElementById('recipe-detail').classList.add('hidden');
        document.getElementById('recipe-list').style.display = 'grid';
        document.getElementById('feedback').style.display = 'block';
    });

    // Fungsi untuk membuka modal dan mengisi datanya
    function openModal(recipe) {
        modalTitle.textContent = recipe.name;
        modalImage.src = recipe.image;
        modalHistory.textContent = recipe.history;

        modalIngredients.innerHTML = '';
        recipe.ingredients.forEach(ingredient => {
            const li = document.createElement('li');
            li.textContent = ingredient;
            modalIngredients.appendChild(li);
        });

        modalInstructions.innerHTML = recipe.instructions.split('. ').map(step => `<p>${step}.</p>`).join('');
        
        modal.style.display = 'block';
    }

    // Fungsi untuk menutup modal
    function closeModal() {
        modal.style.display = 'none';
    }

    closeButton.addEventListener('click', closeModal);

    // Menutup modal jika user mengklik di luar area modal
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            closeModal();
        }
    });

    // Feedback Form Handling
    const feedbackForm = document.getElementById('feedback-form');
    const feedbackItems = document.getElementById('feedback-items');

    // Load existing feedback from localStorage
    function loadFeedback() {
        const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
        feedbackItems.innerHTML = '';
        feedbacks.forEach(feedback => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${feedback.name} (${feedback.email}):</strong> ${feedback.message}`;
            feedbackItems.appendChild(li);
        });
    }

    // Save feedback to localStorage
    function saveFeedback(feedback) {
        const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
        feedbacks.push(feedback);
        localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    }

    // Handle form submission
    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        const feedback = { name, email, message };
        saveFeedback(feedback);
        loadFeedback();

        // Reset form
        feedbackForm.reset();

        // Show success alert
        alert('Terima kasih atas kritik dan saran Anda!');
    });

    // Load feedback on page load
    loadFeedback();

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️ Light Mode';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.textContent = 'Light Mode';
        } else {
            localStorage.removeItem('darkMode');
            darkModeToggle.textContent = 'Dark Mode';
        }
    });
});
