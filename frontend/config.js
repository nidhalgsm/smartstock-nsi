// Fill these 3 values once (the anon key is public by design).
const SUPABASE_URL = "https://nhinrapoyobwcmqpgkya.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5oaW5yYXBveW9id2NtcXBna3lhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3NDA3MDQsImV4cCI6MjEwNzMxNjcwNH0.LyDd-SjmLIGa5v3eQB_q6aqE3yZBmme2f7jtW7qk-Eo";
// On your PC (http://localhost:5500) the app talks to your local backend; online it talks to Render.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const API = LOCAL ? "http://localhost:8000/api/v1" : "https://smartphone-manager.onrender.com/api/v1";
