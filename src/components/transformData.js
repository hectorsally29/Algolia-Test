require('dotenv').config();
const algoliasearch = require('algoliasearch');
const fs = require('fs');

const INDEX_NAME = 'products';

const client = algoliasearch(
    process.env.ALGOLIA_APP_ID,
    process.env.ALGOLIA_API_KEY
  );
const index = client.initIndex(INDEX_NAME);

function transform(record) {
  try {
    const categories = (record && record.categories) || [];
    const price = record && record.price;

    const isCamera = categories.some(cat => 
      cat.toLowerCase().includes('camera')
    );

    if (isCamera && typeof price === 'number') {
      record.price_before_discount = price;
      record.price = Math.floor(price * 0.8);

      record.is_discounted = true;
      record.transformation_date = new Date().toISOString();
    }

    return record;
  } catch (error) {
    console.error(
      `Error transforming record ${record && record.objectID}:`,
      error.message
    );
    return record; 
  }
}

async function runSync() {
  try {
    if (!fs.existsSync('data/products.json')) {
      throw new Error('File not found: data/products.json');
    }
    const rawData = JSON.parse(fs.readFileSync('data/products.json', 'utf8'));
    console.log(`Successfully loaded ${rawData.length} records from disk.`);

    const transformedData = rawData.map(record => transform(record));
    console.log('Transformation complete.');

    // Batch Upload (Chunks of 1,000)
    const chunkSize = 1000;
    for (let i = 0; i < transformedData.length; i += chunkSize) {
      const chunk = transformedData.slice(i, i + chunkSize);
      
      const { taskID } = await index.saveObjects(chunk).wait();
      
      console.log(`Uploaded batch ${Math.floor(i / chunkSize) + 1} (TaskID: ${taskID})`);
    }

    console.log('Sync Completed Successfully');

  } catch (error) {
    console.error('Critical Error during sync:', error.message);
    process.exit(1);
  }
}

runSync();