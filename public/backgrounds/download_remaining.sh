#!/bin/bash

# Remaining Japan images
declare -a images=(
    # Traditional Japanese Temple
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=2000&q=80"
    # Japanese Garden
    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=2000&q=80"
    # Tokyo Skyline at night
    "https://images.unsplash.com/photo-1494522510197-112582e08241?w=2000&q=80"
    # Fushimi Inari Shrine
    "https://images.unsplash.com/photo-1570077189670-809ea874b44c?w=2000&q=80"
)

declare -a names=(
    "japan-traditional-temple.jpg"
    "japan-zen-garden.jpg"
    "japan-tokyo-night.jpg"
    "japan-fushimi-shrine.jpg"
)

echo "Downloading remaining 4 images..."
for i in "${!images[@]}"; do
    echo "Downloading image $((i+1))/4: ${names[$i]}"
    curl -L -s -o "${names[$i]}" "${images[$i]}" --max-time 30
    if [ $? -eq 0 ]; then
        echo "✓ Downloaded: ${names[$i]}"
    else
        echo "✗ Failed to download: ${names[$i]}"
    fi
    sleep 1
done

echo "All downloads complete!"
echo "Total images: $(ls -1 japan-*.jpg 2>/dev/null | wc -l)"
