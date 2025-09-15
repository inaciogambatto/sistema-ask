package main

import (
    "log"
    "net/http"
    "os"
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusOK)
    w.Write([]byte("{\"status\":\"ok\"}"))
}

func main() {
    port := os.Getenv("PORT")
    if port == "" {
        port = "3000"
    }
    mux := http.NewServeMux()
    mux.HandleFunc("/health", healthHandler)
    addr := ":" + port
    log.Printf("API listening on %s", addr)
    log.Fatal(http.ListenAndServe(addr, mux))
}
