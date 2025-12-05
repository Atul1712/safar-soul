const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Read .env.local manually since dotenv might not be available
const envPath = path.join(__dirname, '../.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) env[key.trim()] = value.trim();
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase keys');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTables() {
    console.log('Checking "packages" table...');
    const { data: packages, error: packagesError } = await supabase.from('packages').select('*').limit(1);
    if (packagesError) console.log('Error accessing packages:', packagesError.message);
    else console.log('Packages count:', packages.length);

    console.log('\nChecking "tours" table...');
    const { data: tours, error: toursError } = await supabase.from('tours').select('*').limit(1);
    if (toursError) console.log('Error accessing tours:', toursError.message);
    else {
        console.log('Tours found:', tours.length);
        if (tours.length > 0) console.log('Tours sample keys:', Object.keys(tours[0]));
    }
}

checkTables();
