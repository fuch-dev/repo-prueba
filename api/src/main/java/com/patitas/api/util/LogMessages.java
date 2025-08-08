package com.patitas.api.util;

public final class LogMessages {

    private LogMessages() {}

    public static final String RECEIVED_GET_ALL_REQUEST = "Request received for GET /api/appointments";
    public static final String RECEIVED_GET_BY_ID_REQUEST = "Request received for GET /api/appointments/{}";
    public static final String RECEIVED_POST_REQUEST = "Request received for POST /api/appointments";
    public static final String RECEIVED_PATCH_ATTEND_REQUEST = "Request received for PATCH /api/appointments/{}/attend";

    public static final String FETCHING_ALL_UNATTENDED = "Service: Fetching all unattended appointments from repository.";
    public static final String SEARCHING_BY_ID = "Service: Searching for appointment with ID: {}";
    public static final String SAVING_NEW_APPOINTMENT = "Service: Saving new appointment for pet: {}";
    public static final String SAVING_APPOINTMENT_DATA_DEBUG = "Service: Full appointment data being saved: {}";
    public static final String MARKING_AS_ATTENDED = "Service: Marking appointment with ID: {} as attended.";

    public static final String HANDLING_RESOURCE_NOT_FOUND = "ResourceNotFoundException caught: {}";
    public static final String HANDLING_VALIDATION_ERROR = "MethodArgumentNotValidException caught: {}";
}