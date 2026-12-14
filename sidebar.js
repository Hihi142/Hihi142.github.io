document.getElementById("sidebar").innerHTML = `
    <img class="portrait" src="assets/photo3.jpg" alt="Xusheng Zhi" width="2074" height="2147">
    <div>
        <div class="name">Xusheng Zhi | <span lang="zh-Hans">智旭生</span></div>
        <div class="contact">
            <button type="button" aria-expanded="false" aria-controls="email-rule">Email</button>
            <a href="https://github.com/Hihi142">GitHub</a>
        </div>
        <p id="email-rule" hidden>
            [first initial][last name]8<br>
            [at] wisc [dot] edu
        </p>
    </div>
`;

const emailButton = document.querySelector('[aria-controls="email-rule"]');
const emailRule = document.getElementById("email-rule");

emailButton.addEventListener("click", () => {
    emailRule.hidden = !emailRule.hidden;
    emailButton.setAttribute("aria-expanded", String(!emailRule.hidden));
});
