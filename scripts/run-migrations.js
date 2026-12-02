#!/usr/bin/env node

/**
 * Run PostgreSQL migrations for Vercel Postgres
 * 
 * Usage:
 *   node scripts/run-migrations.js
 * 
 * Requirements:
 *   - POSTGRES_URL environment variable must be set
 *   - Run this locally with Vercel CLI: vercel env pull .env.local
 */

const fs = require('fs');
const path = require('path');

async function runMigrations() {
  // Check for postgres URL
  if (!process.env.POSTGRES_URL && !process.env.POSTGRES_URL_NON_POOLING) {
    console.error('❌ Error: POSTGRES_URL environment variable not set');
    console.error('Run: vercel env pull .env.local');
    process.exit(1);
  }

  try {
    // Dynamic import for ES modules
    const { sql } = await import('@vercel/postgres');

    console.log('🚀 Starting migration...\n');

    // Read the migration file
    const migrationPath = path.join(__dirname, '..', 'migrations', 'apply-migrations.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf-8');

    console.log('📄 Loaded migration file: apply-migrations.sql');

    // Split by semicolons to execute statements one by one
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    console.log(`📊 Found ${statements.length} SQL statements to execute\n`);

    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      // Skip comments and empty statements
      if (statement.startsWith('--') || statement.trim().length === 0) {
        continue;
      }

      try {
        await sql.query(statement);
        console.log(`✅ Statement ${i + 1}/${statements.length} executed successfully`);
      } catch (error) {
        // Ignore "already exists" errors
        if (error.message.includes('already exists')) {
          console.log(`⚠️  Statement ${i + 1}/${statements.length} skipped (already exists)`);
        } else {
          throw error;
        }
      }
    }

    console.log('\n✨ Migration completed successfully!');
    console.log('\n📋 Verifying tables...');

    // Verify tables were created
    const result = await sql.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log('\n📊 Created tables:');
    result.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });

    console.log('\n🎉 Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Migration failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

runMigrations();
