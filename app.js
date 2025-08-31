function checkVowels() {
    let inputText = document.getElementById('inputText').value;
    let resultDiv = document.getElementById('result');
    let errorDiv = document.getElementById('error');

    resultDiv.innerHTML = '';
    errorDiv.textContent = '';

    if (inputText.trim() === '') {
        errorDiv.textContent = '❌ Please enter some text.';
        return;
    }

    let vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;

    // har character check karo aur agar vowel hai to <span> ke andar wrap karo
    let highlightedText = '';
    for (let i = 0; i < inputText.length; i++) {
        let char = inputText[i];
        if (vowels.includes(char.toLowerCase())) {
            highlightedText += `<span class="highlight">${char}</span>`;
            count++;
        } else {
            highlightedText += char;
        }
    }

    resultDiv.innerHTML = `✅ Number of vowels: ${count}<br><br><strong>Highlighted Text:</strong><br>${highlightedText}`;
}
