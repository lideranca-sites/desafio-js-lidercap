package libsgologger

import (
	"fmt"
	"time"
)

// Logger represents a simple logger
type Logger struct {
	prefix string
}

// NewLogger creates a new logger instance
func NewLogger(prefix string) *Logger {
	return &Logger{prefix: prefix}
}

// Info logs an info message
func (l *Logger) Info(message string) {
	fmt.Printf("[%s] INFO: %s\n", l.prefix, message)
}

// Error logs an error message
func (l *Logger) Error(message string) {
	fmt.Printf("[%s] ERROR: %s\n", l.prefix, message)
}

// Debug logs a debug message with timestamp
func (l *Logger) Debug(message string) {
	fmt.Printf("[%s] DEBUG [%s]: %s\n", l.prefix, time.Now().Format(time.RFC3339), message)
}

// LibsGoLogger returns a greeting message (legacy function)
func LibsGoLogger(name string) string {
	result := "LibsGoLogger " + name
	return result
}
