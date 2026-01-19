import Papa from 'papaparse';

export const loadCSV = async (filePath) => {
    try {
        const response = await fetch(filePath);
        const reader = response.body.getReader();
        const result = await reader.read();
        const decoder = new TextDecoder('utf-8');
        const csv = decoder.decode(result.value);

        return new Promise((resolve, reject) => {
            Papa.parse(csv, {
                header: true,
                dynamicTyping: true,
                skipEmptyLines: true,
                complete: (results) => {
                    resolve(results.data);
                },
                error: (error) => {
                    reject(error);
                }
            });
        });
    } catch (error) {
        console.error(`Error loading CSV from ${filePath}:`, error);
        return [];
    }
};

export const loadJSON = async (filePath) => {
    try {
        const response = await fetch(filePath);
        return await response.json();
    } catch (error) {
        console.error(`Error loading JSON from ${filePath}:`, error);
        return [];
    }
};
