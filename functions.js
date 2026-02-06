/**
 * @callback ASD
 * @returns {}
*/

/**
 * callback-nek 2 paramétere van
 * @param {number} num1 
 * @param {number} num2 
 * @param {ASD} callback 
 * @returns {HTMLObjectElement}
 */
function muvelet(num1, num2, callback){
    const variable = callback(num1, num2);
    const object = { result: variable};

    return object;
}

/**
 * 
 * @param {string} string 
 * @returns {}
 */
function muveletLetrehoz(string, callback){
    if (string === '*'){
        return (a, b) => {a * b};
    }
    else if (string === '-'){
        return (a, b) => {a - b};
    }
    else if (string === '+'){
        return (a, b) => {a + b};
    }
}

class Gomb{
    

    createButton(){

    }
}