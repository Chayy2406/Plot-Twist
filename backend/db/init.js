const pool = require('../config/database');
const fs = require('fs');
const path = require('path');

async function initializeDatabase() {
  const client = await pool.connect();

  try {
    console.log('Starting database initialization...');

    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(schema);
    console.log('✓ Database schema created successfully');

    const existingMovies = await client.query('SELECT COUNT(*) FROM Movie');

    if (parseInt(existingMovies.rows[0].count) === 0) {
      console.log('Seeding database with sample data...');

      const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
      await client.query(seed);

      console.log('✓ Database seeded successfully');

      const userCount = await client.query('SELECT COUNT(*) FROM "User"');
      const movieCount = await client.query('SELECT COUNT(*) FROM Movie');
      const actorCount = await client.query('SELECT COUNT(*) FROM Actor');
      const questionCount = await client.query('SELECT COUNT(*) FROM Question');

      console.log(`  - ${userCount.rows[0].count} users`);
      console.log(`  - ${movieCount.rows[0].count} movies`);
      console.log(`  - ${actorCount.rows[0].count} actors`);
      console.log(`  - ${questionCount.rows[0].count} questions`);
    } else {
      console.log(`✓ Data already exists (${existingMovies.rows[0].count} movies found)`);
    }

    console.log('\nDatabase initialization completed successfully!');
    console.log('\nSample credentials for testing:');
    console.log('  Email: jake757@gmail.com');
    console.log('  Password: password123\n');

  } catch (err) {
    console.error('Error initializing database:', err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  initializeDatabase()
    .then(() => process.exit(0))
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { initializeDatabase };
