package main

import (
	"bufio"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"sort"
	"strconv"
)

// Helper function because I am not typing if err != nil each time, fuck that
func check(e error) {
	if e != nil {
		log.Fatal(e)
	}
}

func main() {
	ex, err := os.Executable()
	check(err)
	path := filepath.Join(filepath.Dir(ex), "input")
	file, err := os.Open(path)
	check(err)
	defer file.Close()

	scanner := bufio.NewScanner(file)

	numbers := make(map[string]int)

	for scanner.Scan() {
		numbers[scanner.Text()] += 1
	}

	if err := scanner.Err(); err != nil {
		log.Fatal(err)
	}

	keys := make([]string, 0, len(numbers))

	for key := range numbers {
		keys = append(keys, key)
	}

	sort.Slice(keys, func(i, j int) bool {
		return numbers[keys[i]] > numbers[keys[j]]
	})

	n1, err := strconv.Atoi(keys[0])
	check(err)
	n2, err := strconv.Atoi(keys[1])
	check(err)
	n3, err := strconv.Atoi(keys[2])
	check(err)

	fmt.Println(n1 * n2 * n3)
}
