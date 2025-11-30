# Project - hand-cli

## Version 1.0.0

### Summary

#### Purpose

This is first version of "Hand-CLI". This CLI is a simple tool for creating files and folders. This version doesn't have many functions.
Main idea of this version - create CLI tool for creating files and folders. And in some situations write to user Warnings.

#### Features

Version 1.0.0 includes the following features:

- create file and folder
- recreate file and folder
- ask for confirmation if file exist
- ask for confirmation if folder exist
- take warning if folder is not empty

#### Warnings

Warning situation is a situation when user want create a existing folder and this folder have contain some files and/or folders. In console will be write "**WARNING** folder _$folder_name_ - contain folders: _$count_of_folders_ and files _$count_of_files_".

#### Confirmation

And in situation if file or folder(empty) are exists - CLI ask the user with variants of answer: _(y/n)_.

- _'y'_ -> _YES_ (proceed)
- _'n'_ or any other key -> NO (cancel)

### Project dependencies

**dependencies**:

- **[LIBRARY]** commander - for develop CLI application
- **[LIBRARY]** prompt-sync - for input user answers in console
- **[LIBRARY]** chalk - for make colors in console

**devDependencies**:

- **[LANGUAGE_OPTION]** TypeScript - for strict developing
- **[TYPES]** @types/node - add node types in ts
- **[TYPES]** @types/prompt-sync - add prompt-sync types in ts
- **[PRETTIER]** prettier - for prettify code on own rules
- **[LIBRARY]** rimraf - for deleting directories on build
- **[LIBRARY]** tsconfig-paths - for use @/ in develop mode
- **[LIBRARY]** tsc-alias - for parse @/ in production mode

### Project structure

```
project-hand-cli/
│
├── bin/
│   └── index.js
│
├── build/
│   │
│   ├── commands/
│   │   ├── dir.command.js
│   │   └── file.command.js
│   │
│   ├── types/
│   │   └── directory-contain.js
│   │
│   ├── utils/
│   │   ├── access.utils.js
│   │   ├── check-directory.js
│   │   ├── paint.utils.js
│   │   └── prompt.utils.js
│   │
│   └── cli.js
│
├── node_modules/...
├── src/
│   │
│   ├── commands/
│   │   ├── dir.command.ts
│   │   └── file.command.ts
│   │
│   ├── types/
│   │   └── directory-contain.ts
│   │
│   ├── utils/
│   │   ├── access.utils.ts
│   │   ├── check-directory.ts
│   │   ├── paint.utils.ts
│   │   └── prompt.utils.ts
│   │
│   └── cli.ts
│
├── .gitignore
├── .nvmrc
├── .prettierrc
├── .package-lock.json
├── .package.json
├── README.md
└── tsconfig.json
```

### About CLI

**About**

```
Smart CLI tool for creating files and directories.
```

**Options:**

```
-v | --version
-h | --help
```

**Commands:**

```
dir                     Help with creating directories
    Options:
    -n, --name <name>   Flag --name control the name of creating directory
    -h, --help          display help for command

file | fl               Help with creating files
    Options:
    -n, --name <name>   Flag --name control the name of creating file
    -h, --help          display help for command

help
```
