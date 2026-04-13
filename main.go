package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

// Registration matches the data struct
type Registration struct {
	EventDate string `json:"eventDate"`
	Tickets   string `json:"tickets"`
	Terms     bool   `json:"terms"`
}

func registerHandler(w http.ResponseWriter, r *http.Request) {
	// CORS Headers (Safety measure for local development)
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	if r.Method == "POST" {
		var reg Registration
		err := json.NewDecoder(r.Body).Decode(&reg)
		if err != nil {
			http.Error(w, "Invalid JSON input", http.StatusBadRequest)
			return
		}

		// Log to terminal
		fmt.Printf(" Date: %s, Tickets: %s\n", reg.EventDate, reg.Tickets)
	}
}

func main() {
	// 1. API Route
	http.HandleFunc("/register", registerHandler)

	fs := http.FileServer(http.Dir("./"))
	http.Handle("/", fs)

	port := ":3000"
	fmt.Printf("Server started at http://localhost%s\n", port)

	err := http.ListenAndServe(port, nil)
	if err != nil {
		fmt.Printf("Error starting server: %s\n", err)
	}
}