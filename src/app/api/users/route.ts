import { NextResponse } from 'next/server';   //NextResponse is used to send a response back to the frontend in JSON format

// This function handles GET requests to /api/users
export async function GET() {
  try {
    // Fetch data from external API (JSONPlaceholder - free fake API)
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    // Check if request was successful
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    
    // Convert response to JSON
    const data = await response.json();
    
    // Return data as JSON response
    return NextResponse.json(data);
    
  } catch (error) {
    // If something goes wrong, return error
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}