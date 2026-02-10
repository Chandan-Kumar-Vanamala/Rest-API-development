package com.example.telstra_starter_repo_actuator;

import com.fasterxml.jackson.annotation.JsonAlias;

public class CustomerDTO {

    private String iccid;

    @JsonAlias("name")
    private String email;

    private Boolean success;

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public Boolean getSuccess() {
        return this.success;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getEmail() {
        return this.email;
    }

    public void setIccid(String iccid) {
        this.iccid = iccid;
    }

    public String getIccid() {
        return this.iccid;
    }
}
