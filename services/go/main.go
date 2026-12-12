package main

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"

	"github.com/hashicorp/go-retryablehttp"
)

func billingClient() *http.Client {
	client := retryablehttp.NewClient()
	client.RetryMax = 0
	client.RetryWaitMin = time.Millisecond
	client.RetryWaitMax = time.Millisecond
	client.Logger = nil
	return client.StandardClient()
}

func charge(client *http.Client, endpoint string) error {
	request, err := http.NewRequest(http.MethodPost, endpoint, bytes.NewBufferString(`{"account":"member","amount":50}`))
	if err != nil {
		return err
	}
	request.Header.Set("Content-Type", "application/json")
	response, err := client.Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	_, _ = io.Copy(io.Discard, response.Body)
	if response.StatusCode >= 300 {
		return fmt.Errorf("billing returned %d", response.StatusCode)
	}
	return nil
}

func main() {
	if len(os.Args) != 2 {
		fmt.Fprintln(os.Stderr, "usage: billing URL")
		os.Exit(2)
	}
	if err := charge(billingClient(), os.Args[1]); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	fmt.Println("charged")
}
