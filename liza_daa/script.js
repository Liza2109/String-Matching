// ---------------- NAIVE STRING MATCHING ----------------
function naiveMatch() {
    let text = document.getElementById("text").value;
    let pattern = document.getElementById("pattern").value;

    let n = text.length;
    let m = pattern.length;
    let comparisons = 0;
    let positions = [];

    for (let i = 0; i <= n - m; i++) {
        let j;
        for (j = 0; j < m; j++) {
            comparisons++;
            if (text[i + j] !== pattern[j]) {
                break;
            }
        }
        if (j === m) {
            positions.push(i);
        }
    }

    displayResult(
        "Naive String Matching Algorithm",
        text,
        pattern,
        positions,
        comparisons,
        "O(n × m)"
    );
}

// ---------------- KMP ALGORITHM ----------------
function computeLPS(pattern) {
    let lps = Array(pattern.length).fill(0);
    let len = 0;
    let i = 1;

    while (i < pattern.length) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}

function kmpMatch() {
    let text = document.getElementById("text").value;
    let pattern = document.getElementById("pattern").value;

    let lps = computeLPS(pattern);
    let i = 0, j = 0;
    let comparisons = 0;
    let positions = [];

    while (i < text.length) {
        comparisons++;
        if (text[i] === pattern[j]) {
            i++;
            j++;
        }

        if (j === pattern.length) {
            positions.push(i - j);
            j = lps[j - 1];
        } else if (i < text.length && text[i] !== pattern[j]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }

    displayResult(
        "KMP Algorithm",
        text,
        pattern,
        positions,
        comparisons,
        "O(n + m)"
    );
}

// ---------------- OUTPUT DISPLAY ----------------
function displayResult(method, text, pattern, positions, comparisons, complexity) {
    document.getElementById("output").innerHTML = `
        <div class="result-box">
            <div class="result-title">${method}</div>

            <div class="result-row"><b>Text String:</b> ${text}</div>
            <div class="result-row"><b>Pattern String:</b> ${pattern}</div>

            <div class="result-row">
                <b>Pattern Found At Index:</b>
                ${positions.length ? positions.join(", ") : "<span class='not-found'>Not Found</span>"}
            </div>

            <div class="result-row">
                <b>Total Comparisons:</b> ${comparisons}
            </div>

            <div class="result-row">
                <b>Time Complexity:</b> ${complexity}
            </div>
        </div>
    `;
}
