package main

import (
	"fmt"
	"time"
	"libs/go-logger"
)

// Hello returns a greeting message
func Hello(name string) string {
	result := "Hello " + name
	return result
}

// GetCurrentTime returns the current time
func GetCurrentTime() time.Time {
	return time.Now()
}

func main() {
	// Initialize logger
	logger := libsgo.NewLogger("go-api")

	// Log application startup
	logger.Info("Starting Go API application")
	logger.Debug("Application initialized successfully")

	// Use existing functions
	message := Hello("go-api")
	currentTime := GetCurrentTime()

	// Log the results
	logger.Info(fmt.Sprintf("Greeting: %s", message))
	logger.Info(fmt.Sprintf("Current time: %s", currentTime.Format(time.RFC3339)))

	// Display results
	fmt.Println(message)
	fmt.Printf("Current time: %s\n", currentTime.Format(time.RFC3339))

	// Log application shutdown
	logger.Info("Go API application completed successfully")
}
