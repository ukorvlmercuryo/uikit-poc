// we copy the styles to the final build as is to preverve relative import paths
copyPlugin({
    copy: [
        {
            src: 'src/styles',
            dest: 'output-folder',
        },
    ],
})

// ts is bundled in a regular way
