function CsvToArrayData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const csvData = event.target.result;
      const rows = csvData.split('\n').filter((row) => row.trim() !== '');

      if (rows.length === 0) {
        resolve([]);
        return;
      }

      const headers = rows[0].split(',').map((header) => header.trim().replace(/"/g, ''));
      rows.shift();

      const dataArray = rows.map((row) => {
        const rowData = row.split(',').map((data) => data.trim().replace(/"/g, ''));
        const obj = {
          type: 'contact',
          attributes: {},
        };

        headers.forEach((header, index) => {
          if (index < rowData.length) {
            obj.attributes[header] = rowData[index];
          }
        });

        return obj;
      });
      const transformedData = dataArray
        .filter(
          (obj) => obj.attributes?.name || obj.attributes?.phone || obj.attributes?.country_code
        )
        .map((obj) => ({
          type:
            obj.attributes.phone &&
            obj.attributes?.country_code &&
            obj.attributes?.phone.includes(',')
              ? 'contacts'
              : 'contact',
          attributes: {
            name: obj.attributes?.name || '',
            phone: obj.attributes?.phone || '',
            country_code: obj.attributes?.country_code || 91, // Default country code
          },
        }));

      resolve(transformedData);
    };

    reader.onerror = (event) => {
      reject(event.target.error);
    };

    reader.readAsText(file);
  });
}

export default CsvToArrayData;
