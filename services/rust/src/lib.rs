use url::Url;

pub fn return_destination(base: &Url, destination: &str) -> Result<Url, &'static str> {
    let resolved = base.join(destination).map_err(|_| "invalid destination")?;
    if resolved.origin() != base.origin() {
        return Err("destination must remain on the portal origin");
    }
    Ok(resolved)
}
