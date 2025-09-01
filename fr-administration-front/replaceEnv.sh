#!/bin/bash

echo "export const environment = {
    production: false,
    api: \"$1\"
};"  > src/app/environments/environment.ts