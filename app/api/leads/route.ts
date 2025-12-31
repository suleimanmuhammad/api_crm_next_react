import { NextResponse, NextRequest } from 'next/server'

// import mysql2/promise for mysql connectivity

import mysql from 'mysql2/promise'

// import GetDBSettings to retrieve the database connection environment parameters,


const pool = mysql.createPool({
  host: 'srv644.hstgr.io',
  user: 'u436179108_lTzGG',
  password:'UIXMRGahb8',
  database:'u436179108_eqwLY',
});

// define and export the GET handler function



export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM wp_form_leads');
    return NextResponse.json(rows); // Returns a JSON array of user objects
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
