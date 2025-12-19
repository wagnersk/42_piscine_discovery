#!/bin/bash

if [ "$#" -eq 0 ]; then
    echo "No arguments supplied"
    exit 0 

else

total=("$@")

for item in "${total[@]}"; do
    mkdir -p ex$item
done
  
fi


[um,dois]