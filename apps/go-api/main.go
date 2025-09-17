package main

import (
	"fmt"
	"time"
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
	fmt.Println(Hello("go-api"))
	fmt.Printf("Current time: %s\n", GetCurrentTime().Format(time.RFC3339))
}
