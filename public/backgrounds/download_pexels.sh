#!/bin/bash

# Using alternative Japan image sources - Pexels and other reliable CDNs
declare -a images=(
    "https://images.pexels.com/photos/2789/mountains-nature-mountain-range-highlands.jpg"
    "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg"
    "https://images.pexels.com/photos/1799/street-city-people-blur.jpg"
    "https://images.pexels.com/photos/2398566/pexels-photo-2398566.jpeg"
    "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg"
)

declare -a names=(
    "japan-water-garden.jpg"
    "japan-urban-street.jpg"
    "japan-castle.jpg"
    "japan-night-lights.jpg"
    "japan-sakura-season.jpg"
)

for i in "${!images[@]}"; do
    echo "Downloading: ${names[$i]}"
    curl -L -s -o "${names[$i]}" "${images[$i]}" --max-time 30
    if [ $(stat -c%s "${names[$i]}" 2>/dev/null) -gt 1000 ]; then
        echo "✓ ${names[$i]}"
    else
        echo "✗ Failed: ${names[$i]}"
    fi
done

echo "Download complete!"
