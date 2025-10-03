const axios = require('axios');

class DictionaryService {
  static async validateWord(word) {
    try {
      const response = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);
      
      if (response.data && response.data.length > 0) {
        const entry = response.data[0];
        return {
          isValid: true,
          meaning: entry.meanings[0]?.definitions[0]?.definition || 'No definition available',
          phonetic: entry.phonetic || '',
          partOfSpeech: entry.meanings[0]?.partOfSpeech || ''
        };
      }
      return { isValid: false };
    } catch (error) {
      // If API fails, we'll use a basic validation
      return { isValid: false, error: 'Dictionary service unavailable' };
    }
  }

  static validateWordStructure(word, lastWord, usedWords) {
    const errors = [];
    
    // Check minimum length
    if (word.length < 4) {
      errors.push('Word must be at least 4 letters long');
    }
    
    // Check if word starts with last letter of previous word
    if (lastWord && word[0].toLowerCase() !== lastWord.slice(-1).toLowerCase()) {
      errors.push(`Word must start with '${lastWord.slice(-1).toUpperCase()}'`);
    }
    
    // Check if word was already used
    if (usedWords.includes(word.toLowerCase())) {
      errors.push('Word has already been used');
    }
    
    // Check if word contains only letters
    if (!/^[a-zA-Z]+$/.test(word)) {
      errors.push('Word must contain only letters');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static calculateScore(word, timeUsed, maxTime = 30) {
    let baseScore = word.length; // Base score based on word length
    
    // Time bonus (faster = more points)
    const timeBonus = Math.max(0, Math.floor((maxTime - timeUsed) / 5));
    
    return {
      baseScore,
      timeBonus,
      totalScore: baseScore + timeBonus
    };
  }
}

module.exports = DictionaryService;
