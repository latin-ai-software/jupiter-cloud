#!/bin/bash

# SPDX-FileCopyrightText: 2020 Jupiter Drive GmbH and Jupiter Drive contributors
# SPDX-License-Identifier: AGPL-3.0-or-later

wget https://phpdoc.org/phpDocumentor.phar

mkdir -p api/

php phpDocumentor.phar --target=./api --directory=./lib/public --title="Jupiter Drive PHP API ($BRANCH)"
