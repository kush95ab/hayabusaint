#!/bin/bash

# Array of Japan-related free images from Unsplash (copyright-free with attribution)
# These are direct download URLs from Unsplash
declare -a images=(
    # Mount Fuji
    "https://images.unsplash.com/photo-1522383868269-c0b922f23739?w=2000&q=80"
    # Senso-ji Temple, Tokyo
    "https://images.unsplash.com/photo-1516905041957-01554e7e4b70?w=2000&q=80"
    # Shibuya Crossing
    "https://images.unsplash.com/photo-1540959375944-7049f642e9a4?w=2000&q=80"
    # Bamboo Forest Kyoto
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=2000&q=80"
    # Cherry Blossoms
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=2000&q=80"
    # Traditional Japanese Temple
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=2000&q=80"
    # Japanese Garden
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=2000&q=80"
    # Tokyo Skyline at night
    "https://images.unsplash.com/photo-1494522510197-112582e08241?w=2000&q=80"
    # Fushimi Inari Shrine
    "https://images.unsplash.com/photo-1570077189670-809ea874b44c?w=2000&q=80"
    # Japanese Garden with Water
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=80"
    # Urban Tokyo street
    "https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=2000&q=80"
    # Japanese Castle
    "https://images.unsplash.com/photo-1522066040896-48cf46bca0d7?w=2000&q=80"
)

# Download images with descriptive names
declare -a names=(
    "japan-mount-fuji.jpg"
    "japan-senso-temple.jpg"
    "japan-shibuya-crossing.jpg"
    "japan-bamboo-forest.jpg"
    "japan-cherry-blossoms.jpg"
    "japan-traditional-temple.jpg"
    "japan-zen-garden.jpg"
    "japan-tokyo-night.jpg"
    "japan-fushimi-shrine.jpg"
    "japan-water-garden.jpg"
    "japan-urban-street.jpg"
    "japan-castle.jpg"
)

echo "Downloading 12 Japan-related copyright-free images..."
for i in "${!images[@]}"; do
    echo "Downloading image $((i+1))/12: ${names[$i]}"
    curl -L -s -o "${names[$i]}" "${images[$i]}" --max-time 30
    if [ $? -eq 0 ]; then
        echo "✓ Downloaded: ${names[$i]}"
    else
        echo "✗ Failed to download: ${names[$i]}"
    fi
done

echo "Download complete!"
ls -lh *.jpg | wc -l
echo "Total JPG files in directory"
