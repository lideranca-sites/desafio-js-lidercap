package libsgologger

import (
	"testing"
)

func TestLibsGoLogger(t *testing.T) {
	result := LibsGoLogger("works")
	if result != "LibsGoLogger works" {
		t.Error("Expected LibsGoLogger to append 'works'")
	}
}
