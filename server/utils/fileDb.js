const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * Read data from a JSON file
 * @param {string} filename - Name of the JSON file (without path)
 * @returns {Array|Object} - Parsed JSON data
 */
function readData(filename) {
    const filePath = path.join(dataDir, filename);

    if (!fs.existsSync(filePath)) {
        // Return empty array for new files
        return [];
    }

    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filename}:`, error.message);
        return [];
    }
}

/**
 * Write data to a JSON file
 * @param {string} filename - Name of the JSON file (without path)
 * @param {Array|Object} data - Data to write
 * @returns {boolean} - Success status
 */
function writeData(filename, data) {
    const filePath = path.join(dataDir, filename);

    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error(`Error writing ${filename}:`, error.message);
        return false;
    }
}

/**
 * Find item by ID
 * @param {string} filename - JSON filename
 * @param {string|number} id - Item ID
 * @returns {Object|null} - Found item or null
 */
function findById(filename, id) {
    const data = readData(filename);
    return data.find(item => item.id == id) || null;
}

/**
 * Update item by ID
 * @param {string} filename - JSON filename
 * @param {string|number} id - Item ID
 * @param {Object} updates - Fields to update
 * @returns {Object|null} - Updated item or null
 */
function updateById(filename, id, updates) {
    const data = readData(filename);
    const index = data.findIndex(item => item.id == id);

    if (index === -1) return null;

    data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
    writeData(filename, data);

    return data[index];
}

/**
 * Delete item by ID
 * @param {string} filename - JSON filename
 * @param {string|number} id - Item ID
 * @returns {boolean} - Success status
 */
function deleteById(filename, id) {
    const data = readData(filename);
    const filteredData = data.filter(item => item.id != id);

    if (filteredData.length === data.length) return false;

    writeData(filename, filteredData);
    return true;
}

/**
 * Add new item
 * @param {string} filename - JSON filename
 * @param {Object} item - Item to add
 * @returns {Object} - Added item with timestamp
 */
function addItem(filename, item) {
    const data = readData(filename);
    const newItem = {
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    data.push(newItem);
    writeData(filename, data);

    return newItem;
}

module.exports = {
    readData,
    writeData,
    findById,
    updateById,
    deleteById,
    addItem
};
