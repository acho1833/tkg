import React, {Fragment, useState, useCallback} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faFloppyDisk} from '@fortawesome/free-solid-svg-icons';
import {generateImage, downloadZip} from '../../../../utils/exporter';
import {SaveAllDialog} from './SaveAllDialog.react';
import JSZip from 'jszip';

export const SaveAllButton = (props) => {
    const {disabled, tabRef = {}} = props;
    const [showDialog, setShowDialog] = useState(false);
    const [saving, setSaving] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleOpen = () => {
        setShowDialog(true);
    };

    const handleClose = () => {
        setShowDialog(false);
    };

    const handleSave = useCallback(async () => {
        setSaving(true);
        setProgress(0);
        const saveList = [];

        // Let the browser render the progress bar before moving on
        await new Promise((resolve) => setTimeout(resolve, 0));

        // Collect graph elements
        if (tabRef.current) {
            const graphWrappers =
                tabRef.current.getElementsByClassName('graph-wrapper');

            Array.from(graphWrappers).forEach((wrapper) => {
                let graphName = 'visualization';
                let graphElement;

                const graphNameInput =
                    wrapper.querySelector('.graph-name input');
                if (graphNameInput) {
                    graphName = graphNameInput.value;
                }

                const graphContent = wrapper.querySelector('.graph-contents');
                if (graphContent) {
                    graphElement = graphContent;
                }

                if (graphElement) {
                    saveList.push({graphElement, graphName});
                }
            });
        }
        try {
            const zip = new JSZip();
            const total = saveList.length;

            // Create array of promises for zip
            const imagePromises = saveList.map(async (info, index) => {
                const dataUrl = await generateImage(info.graphElement);
                const data = dataUrl.split(',')[1];
                const fileName = `${info.graphName}_${index}.png`;
                zip.file(fileName, data, {base64: true});

                requestAnimationFrame(() => {
                    setProgress(((index + 1) / total) * 100);
                });
            });

            // Wait for all images to be processed
            await Promise.all(imagePromises);

            setProgress(100);
            const zipBlob = await zip.generateAsync({type: 'blob'});
            downloadZip(zipBlob, 'visualizations');
            handleClose();
        } catch (error) {
            console.error('Unable to save visualizations:', error);
        } finally {
            setSaving(false);
            setProgress(0);
        }
    }, [tabRef]);

    return (
        <Fragment>
            <button
                className={`tkg-button${disabled ? ' disabled' : ''}`}
                onClick={handleOpen}
            >
                <div>Save All</div>
                <Icon icon={faFloppyDisk} />
            </button>
            <SaveAllDialog
                show={showDialog}
                onClose={handleClose}
                onSave={handleSave}
                saving={saving}
                progress={progress}
            />
        </Fragment>
    );
};
