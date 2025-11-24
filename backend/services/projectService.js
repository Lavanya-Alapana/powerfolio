const Project = require('../models/Project');

const getAllProjects = async () => {
    const projects = await Project.find().sort({ createdAt: -1 });
    return projects;
};

const getUserProjects = async (userId) => {
    const projects = await Project.find({ user: userId }).sort({ createdAt: -1 });
    return projects;
};

const getProjectById = async (projectId) => {
    const project = await Project.findById(projectId);
    if (!project) {
        throw new Error('Project not found');
    }
    return project;
};

const createProject = async (userId, projectData) => {
    const {
        title,
        description,
        longDescription,
        images,
        liveUrl,
        githubUrl,
        category,
        tags
    } = projectData;

    const newProject = new Project({
        user: userId,
        title,
        description,
        longDescription, // Add this to model if not present, wait, model doesn't have it? I need to check model again.
        images: Array.isArray(images) ? images : [],
        liveUrl,
        githubUrl,
        category,
        tags: Array.isArray(tags) ? tags : [],
    });

    const project = await newProject.save();
    return project;
};

const updateProject = async (userId, projectId, projectData) => {
    let project = await Project.findById(projectId);

    if (!project) {
        throw new Error('Project not found');
    }

    // Make sure user owns project
    if (project.user.toString() !== userId) {
        throw new Error('User not authorized');
    }

    const {
        title,
        description,
        longDescription,
        images,
        liveUrl,
        githubUrl,
        category,
        tags
    } = projectData;

    // Build project object
    const projectFields = {};
    if (title) projectFields.title = title;
    if (description) projectFields.description = description;
    if (longDescription) projectFields.longDescription = longDescription;
    if (images) projectFields.images = Array.isArray(images) ? images : [];
    if (liveUrl) projectFields.liveUrl = liveUrl;
    if (githubUrl) projectFields.githubUrl = githubUrl;
    if (category) projectFields.category = category;
    if (tags) projectFields.tags = Array.isArray(tags) ? tags : [];

    project = await Project.findByIdAndUpdate(
        projectId,
        { $set: projectFields },
        { new: true }
    );

    return project;
};

const deleteProject = async (userId, projectId) => {
    const project = await Project.findById(projectId);

    if (!project) {
        throw new Error('Project not found');
    }

    // Make sure user owns project
    if (project.user.toString() !== userId) {
        throw new Error('User not authorized');
    }

    await project.deleteOne();
    return { msg: 'Project removed' };
};

module.exports = {
    getAllProjects,
    getUserProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
};
