import { NextResponse, NextRequest } from 'next/server'

// import mysql2/promise for mysql connectivity

import mysql from 'mysql2/promise'

// import GetDBSettings to retrieve the database connection environment parameters,

// and the IDBSettings object interface

import { GetDBSettings, IDBSettings } from '@/sharedCode/common'

// 1. populate the connection parameters

let connectionParams = {
host: 'srv644.hstgr.io',
port: 3306,
user: 'u436179108_81CQC',
password: 'rDZQqZE6o4',
database: 'u436179108_ltuar'
}

// define and export the GET handler function



export async function GET(request: NextRequest) {
  let id = ''

  let first_name = ''

  try {


    // 2. connect to database

    const connection = await mysql.createConnection(connectionParams)

    // 3. create a query to fetch data

    let get_exp_query = ''



    get_exp_query = 'SELECT id,first_name FROM wp_form_leads'

    // we can use this array to pass parameters to the SQL query

    let values: any[] = [id, first_name]

      // 4. exec the query and retrieve the results

      const [rows] = await connection.execute(get_exp_query, values)
    // 5. close the connection when done
    connection.end()

    // return the results as a JSON API response

    return NextResponse.json({ rows })
  } catch (err) {
    console.log('ERROR: API - ', (err as Error).message)

    const response = {
      error: (err as Error).message,

      returnedStatus: 200,
    }

    return NextResponse.json(response, { status: 200 })
  }
}
