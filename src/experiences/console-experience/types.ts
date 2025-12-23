// Copyright 2025 Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {BaseContentOptions, ExperienceType, IBaseExperience} from '../base-experience';
import {ToolbarOption} from '../dashboard-experience';

export interface IConsoleExperience extends IBaseExperience {
    experienceType: typeof ExperienceType.CONSOLE;
}

export interface InternalConsoleExperience extends IConsoleExperience {
    contextId: string;
}

export interface ConsoleToolbarOptions {
    executiveSummary?: boolean | ToolbarOption;
    dataQnA?: boolean | ToolbarOption;
    buildVisual?: boolean | ToolbarOption;
    buildStory?: boolean | ToolbarOption;
}

export interface ConsoleContentOptions extends BaseContentOptions {
    locale?: string;
    toolbarOptions?: ConsoleToolbarOptions;
    accessibilityOptions?: {
        enableReflow?: boolean;
    };
}

export interface TransformedConsoleContentOptions extends BaseContentOptions {
    locale?: string;
    showExecutiveSummaryIcon?: boolean;
    showDataQnAIcon?: boolean;
    showBuildVisualIcon?: boolean;
    showBuildStoryIcon?: boolean;
    enableReflow?: boolean;
}
