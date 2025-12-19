#!/bin/bash

if [ "$#" -eq 0 ]; then
    echo "No arguments supplied"
    exit 0 

elif [ "$#" -eq 1 ]; then
    echo $1
    exit 0 
elif [ "$#" -eq 2 ]; then
    echo $1
    echo $2
    exit 0 
elif  [ "$#" -ge 3 ]; then
    echo $1
    echo $2
    echo $3
    exit 0 
fi