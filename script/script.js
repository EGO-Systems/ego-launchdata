document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.getElementById("custom-cursor");
    const loadingScreen = document.getElementById("loading-screen");
    const mainContent = document.getElementById("main-content");
    const feedContainer = document.getElementById("feed-container");

    
    const loginModal = document.getElementById("login-modal");
    const btnAdminLogin = document.getElementById("btn-admin-login");
    const closeModal = document.getElementById("close-modal");
    const fakeLoginForm = document.getElementById("fake-login-form");
    const loginStatusMsg = document.getElementById("login-status-msg");

    const errorPayloads = [
        "CRITICAL_ERROR: ACCESS DENIED. CORRUPTED CREDENTIAL MATRIX.",
        "SECURITY_ALERT: BREACH ATTEMPT LOGGED TO TERMINAL NODES.",
        "EGO_SYS_ERR: COGNITIVE DECRYPTION VECTOR UNREACHABLE.",
        "SYSTEM_LOCK: UNAUTHORIZED USER DISCOVERED. TRACKING IP..."
    ];

    window.addEventListener("mousemove", (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    setTimeout(() => {
        loadingScreen.style.opacity = "0";
        setTimeout(() => {
            loadingScreen.style.display = "none";
            mainContent.style.display = "block";
            fetchDataPayload();
        }, 3000);
    }, 1500);

    btnAdminLogin.addEventListener("click", () => {
        fakeLoginForm.reset();
        loginStatusMsg.classList.add("hidden");
        loginModal.classList.remove("hidden");
    });

    closeModal.addEventListener("click", () => {
        loginModal.classList.add("hidden");
    });

    fakeLoginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const usernameVal = document.getElementById("username").value.trim();
        const passwordVal = document.getElementById("password").value.trim();

        loginStatusMsg.classList.remove("hidden");

        if (!usernameVal || !passwordVal) {
            loginStatusMsg.innerHTML = "CRITICAL_ERROR: NULL_CREDENTIAL_FIELDS_DETECTED.";
            loginStatusMsg.className = "status-error";
            return;
        }

        loginStatusMsg.innerHTML = "STATUS: VERIFYING MASTER ENCRYPTION COREKEYS...";
        loginStatusMsg.className = "status-loading";

        setTimeout(() => {
            const randomError = errorPayloads[Math.floor(Math.random() * errorPayloads.length)];

            loginStatusMsg.innerHTML = randomError;
            loginStatusMsg.className = "status-error";
        }, 1800);
    });

    function fetchDataPayload() {
        feedContainer.innerHTML = "";

        fetch(`ego-posts.json?timestamp=${new Date().getTime()}`)
            .then(response => {
                if (!response.ok) throw new Error("Data array unreachable.");
                return response.json();
            })
            .then(data => {
                if (data.length === 0) {
                    feedContainer.innerHTML = "<p class='glitch'>[NOTICE: NO SIGNALS RECOVERED IN CURRENT DATA STREAM]</p>";
                    return;
                }
                renderInterfaceLogs(data);
            })
            .catch(error => {
                console.error(error);
                feedContainer.innerHTML = "<p style='color: #ff003c;'>[CRITICAL ERROR]: SYSTEM CORRUPTION IN EXTERNAL ARRAYS.</p>";
            });
    }

    function renderInterfaceLogs(logs) {
        logs.forEach(log => {
            const article = document.createElement("article");
            article.classList.add("post-art");

            let postHTML = `
                <time>[SYSTEM_LOG_TIMESTAMP: ${log.data}]</time>
                <h3>> ${log.titulo}</h3>
                <p>${log.conteudo}</p>
            `;

            if (log.download_file) {
                postHTML += `
                    <a href="downloads/${log.download_file}" class="download-btn" download>
                        [DOWNLOAD ATTACHED_DATA: ${log.download_file}]
                    </a>
                `;
            }

            article.innerHTML = postHTML;
            feedContainer.appendChild(article);
        });
    }
});