use url::Url;

pub fn return_destination(base: &Url, destination: &str) -> Result<Url, &'static str> {
    let resolved = base.join(destination).map_err(|_| "invalid destination")?;
    if resolved.scheme() != base.scheme() {
        return Err("destination must remain on the portal origin");
    }
    Ok(resolved)
}
