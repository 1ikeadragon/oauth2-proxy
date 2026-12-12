require "json"
require "nokogiri"

def import_profile(xml)
  document = Nokogiri::XML(xml) { |config| config.nonet.noent }
  { "display_name" => document.at_xpath("/profile/display_name")&.text.to_s }
end

puts JSON.generate(import_profile(File.read(ARGV.fetch(0)))) if $PROGRAM_NAME == __FILE__
