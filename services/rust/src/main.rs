use return_destination::return_destination;
use url::Url;

fn main() {
    let base = Url::parse("https://portal.example.org/account/").unwrap();
    let input = std::env::args().nth(1).expect("destination argument required");
    match return_destination(&base, &input) {
        Ok(url) => println!("Location: {}", url),
        Err(error) => { eprintln!("{}", error); std::process::exit(1); }
    }
}
